import React, { useMemo } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Rect, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors, radius, spacing } from '../../theme/tokens';
import { typography } from '../../theme/typography';

interface DataPoint {
  label: string;
  value: number;
}

interface BarChartProps {
  data: DataPoint[];
  height?: number;
  width?: number;
  barColor?: string;
  showLabels?: boolean;
}

export function BarChart({
  data,
  height = 200,
  width = 300,
  barColor = colors.primary,
  showLabels = true,
}: BarChartProps): React.ReactElement {
  const padding = 10;
  const availableWidth = width - padding * 2;
  const availableHeight = height - (showLabels ? 30 : 10);

  const bars = useMemo(() => {
    if (!data || data.length === 0) return [];
    const max = Math.max(...data.map(d => d.value), 1);
    const barWidth = Math.max(availableWidth / data.length - 8, 8);

    return data.map((item, index) => {
      const normalizedValue = item.value / max;
      const barHeight = Math.max(normalizedValue * availableHeight, 4);
      const x =
        padding +
        index * (availableWidth / data.length) +
        (availableWidth / data.length - barWidth) / 2;
      const y = availableHeight - barHeight;

      return {
        x,
        y,
        width: barWidth,
        height: barHeight,
        value: item.value,
        label: item.label,
      };
    });
  }, [data, availableWidth, availableHeight, padding]);

  if (!data || data.length === 0) {
    return (
      <View style={[styles.emptyContainer, { height, width }]}>
        <Text style={styles.emptyText}>No data available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Svg width={width} height={availableHeight + 4}>
        <Defs>
          <LinearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={barColor} stopOpacity="1" />
            <Stop offset="1" stopColor={barColor} stopOpacity="0.6" />
          </LinearGradient>
        </Defs>
        {bars.map((bar, index) => (
          <Rect
            key={index}
            x={bar.x}
            y={bar.y}
            width={bar.width}
            height={bar.height}
            rx={4}
            ry={4}
            fill="url(#barGrad)"
          />
        ))}
      </Svg>

      {showLabels && (
        <View style={[styles.labelsContainer, { width }]}>
          {data.map((item, index) => (
            <Text
              key={index}
              style={[styles.label, { width: width / data.length }]}
              numberOfLines={1}
            >
              {item.label}
            </Text>
          ))}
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
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceHover,
    borderRadius: radius.md,
  },
  emptyText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 4,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 10,
  },
});

