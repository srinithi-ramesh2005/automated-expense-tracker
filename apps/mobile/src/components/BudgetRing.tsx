import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors, typography } from '../theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface BudgetRingProps {
  spent: number;
  total: number;
  size?: number;
  strokeWidth?: number;
}

export function BudgetRing({
  spent,
  total,
  size = 200,
  strokeWidth = 16,
}: BudgetRingProps): React.ReactElement {
  const center = size / 2;
  const radius = center - strokeWidth;
  
  // Calculate percentage, maxing at 1 (100%)
  const percentage = Math.min(spent / (total || 1), 1);
  
  // Is over budget?
  const isOverBudget = spent > total;
  
  // Animation state
  const progress = useSharedValue(0);

  useEffect(() => {
    // Spring to target percentage on mount or update
    progress.value = withSpring(percentage, {
      damping: 15,
      stiffness: 90,
    });
  }, [percentage, progress]);

  // Determine color based on progress
  const getColor = () => {
    if (isOverBudget) return colors.error;
    if (percentage > 0.85) return colors.warning;
    return colors.primary;
  };

  const ringColor = getColor();

  const circumference = 2 * Math.PI * radius;
  const animatedCircleProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
  }));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colors.border}
          strokeWidth={strokeWidth}
        />
        <AnimatedCircle
          animatedProps={animatedCircleProps}
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
      
      {/* Inner Content */}
      <View style={styles.innerContent}>
        <Text style={styles.spentText}>
          {isOverBudget ? 'Over budget' : 'Remaining'}
        </Text>
        <Text style={[styles.amountText, { color: isOverBudget ? colors.error : colors.textPrimary }]}>
          ₹{((total - spent) / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spentText: {
    ...typography.labelMedium,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  amountText: {
    ...typography.h2,
    fontWeight: '700',
  },
});
