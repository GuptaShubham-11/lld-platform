'use client';

import { cn } from '@/lib/utils';

interface RadarMetric {
  label: string;
  value: number; // 0-100 score
}

interface RadarChartProps {
  metrics: RadarMetric[];
  className?: string;
  width?: number; // defaults to 200
  height?: number; // defaults to 160
}

export function RadarChart({
  metrics = [],
  className,
  width = 200,
  height = 160,
}: RadarChartProps) {
  if (metrics.length === 0) {
    return null;
  }

  // Convert scores (0-100) to radius percentages (0-1)
  const getRadius = (value: number) => {
    // Scale: 0-100 -> 0-100% of max radius
    return value / 100;
  };

  const points = metrics
    .map((metric, index) => {
      const angle = (index / metrics.length) * Math.PI * 2 - Math.PI / 2; // Start from top
      const radius = getRadius(metric.value) * Math.min(width, height) * 0.4; // 40% of min dimension
      const cx = width / 2 + radius * Math.cos(angle);
      const cy = height / 2 + radius * Math.sin(angle);
      return `${cx},${cy}`;
    })
    .join(' ');

  // Create grid lines (inner polygons)
  const gridLines = [0.25, 0.5, 0.75].map((ratio) => {
    const points = metrics
      .map((_, index) => {
        const angle = (index / metrics.length) * Math.PI * 2 - Math.PI / 2;
        const radius = ratio * Math.min(width, height) * 0.4;
        const cx = width / 2 + radius * Math.cos(angle);
        const cy = height / 2 + radius * Math.sin(angle);
        return `${cx},${cy}`;
      })
      .join(' ');
    return <polygon key={`grid-${ratio}`} points={points} className="stroke-border/40" />;
  });

  return (
    <div className={cn('relative h-full w-full', className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        {/* Outer geometry */}
        <polygon
          points={metrics
            .map((_, index) => {
              const angle = (index / metrics.length) * Math.PI * 2 - Math.PI / 2;
              const radius = Math.min(width, height) * 0.4;
              const cx = width / 2 + radius * Math.cos(angle);
              const cy = height / 2 + radius * Math.sin(angle);
              return `${cx},${cy}`;
            })
            .join(' ')}
          className="fill-background stroke-border"
          strokeWidth="1"
        />

        {/* Grid lines */}
        {gridLines}

        {/* Actual score shape */}
        <polygon points={points} className="stroke-primary" strokeWidth="1.5" />

        {/* Score points */}
        {metrics.map((metric, index) => {
          const angle = (index / metrics.length) * Math.PI * 2 - Math.PI / 2;
          const radius = getRadius(metric.value) * Math.min(width, height) * 0.4;
          const cx = width / 2 + radius * Math.cos(angle);
          const cy = height / 2 + radius * Math.sin(angle);

          return (
            <circle
              key={index}
              cx={cx}
              cy={cy}
              r="2.5"
              className="fill-background stroke-primary"
              strokeWidth="1.5"
            />
          );
        })}

        {/* Center */}
        <circle cx={width / 2} cy={height / 2} r="3" className="fill-primary" />
      </svg>
    </div>
  );
}
