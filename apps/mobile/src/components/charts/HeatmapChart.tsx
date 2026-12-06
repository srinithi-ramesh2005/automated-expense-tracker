import React, { useMemo } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { colors, radius, spacing } from '../../theme/tokens';
import { typography } from '../../theme/typography';

interface HeatmapDataPoint {
  dayOfWeek: number; // 0 (Sun) to 6 (Sat)
  hourOfDay: number; // 0 to 23
  intensity: number; // 0 to 1
}

interface HeatmapChartProps {
  data: HeatmapDataPoint[];
  width?: number;
  height?: number;
  baseColor?: string;
}

export function HeatmapChart({
  data,
  width = 300,
  height = 150,
  baseColor = colors.primary,
}: HeatmapChartProps): React.ReactElement {
  const paddingX = 30;
  const paddingY = 20;
  const chartWidth = width - paddingX;
  const chartHeight = height - paddingY;
  const cellWidth = chartWidth / 7;
  const cellHeight = chartHeight / 6;
  const cellPadding = 2;

  const cells = useMemo(() => {
    if (!data || data.length === 0) return [];
    return data.map((item) => {
      const timeBlock = Math.floor(item.hourOfDay / 4);
      const x = item.dayOfWeek * cellWidth + cellPadding;
      const y = timeBlock * cellHeight + cellPadding;
      const opacity = Math.min(Math.max(0.12, item.intensity), 1);

      return {
        x,
        y,
        width: Math.max(cellWidth - cellPadding * 2, 2),
        height: Math.max(cellHeight - cellPadding * 2, 2),
        opacity,
      };
    });
  }, [data, cellWidth, cellHeight]);

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const times = ['Night', 'Morn', 'Noon', 'Eve'];

  if (!data || data.length === 0) {
    return (
      <View style={[styles.emptyContainer, { height, width }]}>
        <Text style={styles.emptyText}>No heatmap data</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row' }}>
        <View style={[styles.yAxis, { height: chartHeight }]}>
          {times.map((t, i) => (
            <Text key={i} style={styles.axisLabel}>
              {t}
            </Text>
          ))}
        </View>

        <Svg width={chartWidth} height={chartHeight}>
          {cells.map((cell, index) => (
            <Rect
              key={index}
              x={cell.x}
              y={cell.y}
              width={cell.width}
              height={cell.height}
              rx={3}
              ry={3}
              fill={baseColor}
              fillOpacity={cell.opacity}
            />
          ))}
        </Svg>
      </View>

      <View style={[styles.xAxis, { width: chartWidth, marginLeft: paddingX }]}>
        {days.map((d, i) => (
          <Text
            key={i}
            style={[styles.axisLabel, { width: cellWidth, textAlign: 'center' }]}
          >
            {d}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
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
  yAxis: {
    width: 30,
    justifyContent: 'space-around',
    paddingRight: 4,
  },
  xAxis: {
    flexDirection: 'row',
    marginTop: 4,
  },
  axisLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 9,
  },
});

