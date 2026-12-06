import React, { useMemo } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, radius, spacing } from '../../theme/tokens';
import { typography } from '../../theme/typography';

interface DataPoint {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DataPoint[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerValue?: string;
}

export function DonutChart({
  data,
  size = 200,
  strokeWidth = 30,
  centerLabel,
  centerValue,
}: DonutChartProps): React.ReactElement {
  const center = size / 2;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;

  const { slices, total } = useMemo(() => {
    if (!data || data.length === 0) return { slices: [], total: 0 };

    const totalVal = data.reduce((acc, curr) => acc + curr.value, 0);
    if (totalVal === 0) return { slices: [], total: 0 };

    let accumulated = 0;
    const computedSlices = data.map((item) => {
      const percentage = item.value / totalVal;
      const length = percentage * circumference;
      // Add a tiny 2px gap if there are multiple slices
      const dashLength = data.length > 1 ? Math.max(length - 2, 1) : length;
      const offset = -accumulated;
      accumulated += length;

      return {
        color: item.color,
        strokeDasharray: `${dashLength} ${circumference}`,
        strokeDashoffset: offset,
      };
    });

    return { slices: computedSlices, total: totalVal };
  }, [data, circumference]);

  if (!data || data.length === 0 || total === 0) {
    return (
      <View style={[styles.container, { width: size, height: size }]}>
        <Svg width={size} height={size}>
          <Circle
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke={colors.border}
            strokeWidth={strokeWidth}
          />
        </Svg>
        <View style={styles.centerContent}>
          <Text style={styles.emptyText}>No expenses</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        {/* Background track */}
        <Circle
          cx={center}
          cy={center}
          r={r}
          fill="none"
          stroke={colors.surfaceHover}
          strokeWidth={strokeWidth}
        />
        {/* Slices */}
        {slices.map((slice, index) => (
          <Circle
            key={index}
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke={slice.color}
            strokeWidth={strokeWidth}
            strokeDasharray={slice.strokeDasharray}
            strokeDashoffset={slice.strokeDashoffset}
            strokeLinecap="butt"
            transform={`rotate(-90 ${center} ${center})`}
          />
        ))}
      </Svg>

      {(centerLabel || centerValue) && (
        <View
          style={[
            styles.centerContent,
            { width: size - strokeWidth * 2, height: size - strokeWidth * 2 },
          ]}
        >
          {centerLabel && <Text style={styles.centerLabel}>{centerLabel}</Text>}
          {centerValue && <Text style={styles.centerValue}>{centerValue}</Text>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  centerContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerLabel: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  centerValue: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: '700',
  },
});

