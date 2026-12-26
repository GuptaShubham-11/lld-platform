'use client';

import * as React from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Alert02Icon, CheckIcon, InformationCircleIcon } from '@hugeicons/core-free-icons';
import { cn } from '@/lib/utils';

interface Metric {
  label: string;
  score: number;
  /** Label position, as a percentage of the radar container. */
  x: number;
  y: number;
  /** Score point position in the SVG viewBox. */
  cx: number;
  cy: number;
  wentWell: string;
  breaks: string;
  missed: string;
}

const metrics: Metric[] = [
  {
    label: 'Class Design',
    score: 70,
    x: 50,
    y: 8,
    cx: 100,
    cy: 30,
    wentWell: 'Ticket and ParkingSpot each own one responsibility.',
    breaks: 'ParkingLot also handles fees, so rate changes ripple into ticketing.',
    missed: 'No exit path closes an open ticket when a vehicle leaves.',
  },
  {
    label: 'SOLID',
    score: 63,
    x: 88,
    y: 38,
    cx: 154,
    cy: 69,
    wentWell: 'Payment sits behind a small interface, not a concrete gateway.',
    breaks: 'ParkingLot picks its own strategy, so swapping means editing it.',
    missed: 'No cover for when no spot fits the requested size.',
  },
  {
    label: 'Extensibility',
    score: 43,
    x: 74,
    y: 82,
    cx: 131,
    cy: 119,
    wentWell: 'Vehicle stays separate from spots, so new types fit easily.',
    breaks: 'Rates are hard coded in one method. New pricing means editing it.',
    missed: 'No trace of how a new payment method plugs into checkout.',
  },
  {
    label: 'Trade-offs',
    score: 50,
    x: 26,
    y: 82,
    cx: 65,
    cy: 112,
    wentWell: 'The allocation assumption is stated up front.',
    breaks: 'A trade-off is named, but what it cost is never said.',
    missed: 'No note on how lookup changes as the lot fills.',
  },
  {
    label: 'Architecture',
    score: 82,
    x: 12,
    y: 38,
    cx: 48,
    cy: 68,
    wentWell: 'Client, gateway, cache and database stay cleanly separated.',
    breaks: 'Nothing breaks structurally at this level.',
    missed: 'Cache and database disagreement after a failed payment.',
  },
];

export function FeedbackPreview() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeMetric = metrics[activeIndex];

  const sections = [
    {
      label: 'What went well',
      text: activeMetric.wentWell,
      icon: CheckIcon,
      iconClassName: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Where it breaks',
      text: activeMetric.breaks,
      icon: Alert02Icon,
      iconClassName: 'text-rose-600 dark:text-rose-400',
    },
    {
      label: 'What you missed',
      text: activeMetric.missed,
      icon: InformationCircleIcon,
      iconClassName: 'text-amber-600 dark:text-amber-400',
    },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <span className="font-space-heading text-base font-semibold text-foreground">
        AI Agent Evaluation
      </span>

      {/* Radar and feedback side by side */}
      <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center">
        {/* Radar */}
        <div className="relative mx-auto h-54 w-72 shrink-0 sm:mx-0">
          <RadarChart metrics={metrics} activeIndex={activeIndex} onActivate={setActiveIndex} />

          {/* Labels */}
          {metrics.map((metric, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={metric.label}
                type="button"
                aria-pressed={isActive}
                aria-label={`${metric.label}, ${metric.score} out of 100`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md px-1 py-0.5 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/30',
                  isActive
                    ? 'bg-background text-foreground'
                    : 'text-foreground hover:bg-muted hover:text-primary'
                )}
                style={{
                  left: `${metric.x}%`,
                  top: `${metric.y}%`,
                }}
              >
                {metric.label}
                <br />({metric.score}/100)
              </button>
            );
          })}
        </div>

        {/* Feedback for the active point */}
        <div
          aria-live="polite"
          className="min-w-0 space-y-2 rounded-lg border border-border bg-background p-4 sm:max-w-3xs"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-space-heading text-sm font-semibold text-foreground">
              {activeMetric.label}
            </span>
            <span className="text-xs text-muted-foreground">{activeMetric.score}/100</span>
          </div>

          {sections.map((section) => (
            <div key={section.label} className="flex items-start gap-2">
              <HugeiconsIcon
                icon={section.icon}
                size={14}
                aria-hidden="true"
                className={cn('mt-0.5 shrink-0', section.iconClassName)}
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-foreground">{section.label}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{section.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RadarChart({
  metrics,
  activeIndex,
  onActivate,
}: {
  metrics: Metric[];
  activeIndex: number;
  onActivate: (index: number) => void;
}) {
  return (
    <svg
      viewBox="0 0 200 160"
      className="absolute inset-0 h-full w-full overflow-visible"
      fill="none"
    >
      {/* Outer geometry */}
      <polygon
        points="100,18 164,64 140,132 60,132 36,64"
        className="fill-background stroke-border"
        strokeWidth="1"
      />

      {/* Middle geometry */}
      <polygon
        points="100,43 141,70 126,112 74,112 59,70"
        className="stroke-border"
        strokeWidth="1"
      />

      {/* Inner geometry */}
      <polygon
        points="100,60 126,76 117,99 83,99 74,76"
        className="stroke-border"
        strokeWidth="1"
      />

      {/* Axis */}
      <path
        d="
                    M100 18 L100 132
                    M36 64 L164 64
                    M60 132 L140 132
                "
        className="stroke-border/60"
        strokeWidth="1"
      />

      {/* Actual score shape */}
      <polygon
        points="
                    100,30
                    154,69
                    131,119
                    65,112
                    48,68
                "
        className="stroke-primary"
        strokeWidth="1.5"
      />

      {/* Score points */}
      {metrics.map((metric, index) => {
        const isActive = index === activeIndex;

        return (
          <g key={metric.label}>
            <circle
              cx={metric.cx}
              cy={metric.cy}
              r={isActive ? 4.5 : 2.5}
              className={cn(
                'pointer-events-none fill-background stroke-primary transition-all',
                isActive && 'fill-primary/20'
              )}
              strokeWidth="1.5"
            />
            {/* Larger invisible hit area so hovering the point itself selects it */}
            <circle
              cx={metric.cx}
              cy={metric.cy}
              r="12"
              fill="transparent"
              stroke="none"
              aria-hidden="true"
              focusable="false"
              className="cursor-pointer"
              onMouseEnter={() => onActivate(index)}
              onClick={() => onActivate(index)}
            />
          </g>
        );
      })}

      {/* Center */}
      <circle cx="100" cy="76" r="3" className="fill-primary" />
    </svg>
  );
}
