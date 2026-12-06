import React, { useMemo } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors, radius, spacing } from '../../theme/tokens';
import { typography } from '../../theme/typography';

interface DataPoint {
  date: string;
  value: number;
}

interface TrendLineChartProps {
  data: DataPoint[];
  height?: number;
  width?: number;
  lineColor?: string;
}

export function TrendLineChart({
  data,
  height = 200,
  width = 300,
  lineColor = colors.primary,
}: TrendLineChartProps): React.ReactElement {
  const { linePath, fillPath } = useMemo(() => {
    if (!data || data.length < 2) return { linePath: '', fillPath: '' };

    const max = Math.max(...data.map((d) => d.value), 1);
    const min = Math.min(...data.map((d) => d.value), 0);
    const range = max - min;

    const paddingX = 10;
    const paddingY = 20;
    const availableWidth = width - paddingX * 2;
    const availableHeight = height - paddingY * 2;
    const stepX = availableWidth / (data.length - 1);

    let lPath = '';
    let fPath = '';

    data.forEach((item, index) => {
      const normalizedValue = range === 0 ? 0.5 : (item.value - min) / range;
      const x = paddingX + index * stepX;
      const y = paddingY + (availableHeight - normalizedValue * availableHeight);

      if (index === 0) {
        lPath += `M ${x} ${y}`;
        fPath += `M ${x} ${y}`;
      } else {
        lPath += ` L ${x} ${y}`;
        fPath += ` L ${x} ${y}`;
      }
    });

    fPath += ` L ${paddingX + availableWidth} ${height} L ${paddingX} ${height} Z`;

    return { linePath: lPath, fillPath: fPath };
  }, [data, height, width]);

  if (!data || data.length < 2) {
    return (
      <View style={[styles.emptyContainer, { height, width }]}>
        <Text style={styles.emptyText}>Not enough data for trend</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={lineColor} stopOpacity="0.35" />
            <Stop offset="1" stopColor={lineColor} stopOpacity="0.0" />
          </LinearGradient>
        </Defs>
        <Path d={fillPath} fill="url(#trendGrad)" />
        <Path
          d={linePath}
          fill="none"
          stroke={lineColor}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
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
});

