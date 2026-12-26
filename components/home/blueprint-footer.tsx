'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

const CORNERS = [
  {
    id: 'tl',
    classes:
      'top-[-3px] left-[-3px] group-hover:-translate-x-[1.5px] group-hover:-translate-y-[1.5px]',
  },
  {
    id: 'tr',
    classes:
      'top-[-3px] right-[-3px] group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]',
  },
  {
    id: 'bl',
    classes:
      'bottom-[-3px] left-[-3px] group-hover:-translate-x-[1.5px] group-hover:translate-y-[1.5px]',
  },
  {
    id: 'br',
    classes:
      'bottom-[-3px] right-[-3px] group-hover:translate-x-[1.5px] group-hover:translate-y-[1.5px]',
  },
] as const;

export function BlueprintFooter() {
  const [isCommitted, setIsCommitted] = React.useState(false);
  const [mousePos, setMousePos] = React.useState<{ x: number; y: number } | null>(null);

  const maskImage = isCommitted
    ? 'none'
    : `radial-gradient(155px circle at ${mousePos ? `${mousePos.x}px` : '50%'} ${mousePos ? `${mousePos.y}px` : '50%'}, #000 0%, transparent 72%)`;

  return (
    <section aria-label="Blueprint wordmark" className="flex flex-col items-center gap-3 px-4">
      <button
        type="button"
        aria-label="designLoop blueprint wordmark, click to commit"
        aria-pressed={isCommitted}
        onClick={() => setIsCommitted((value) => !value)}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setMousePos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
        }}
        className="group relative cursor-pointer select-none appearance-none border-0 bg-transparent px-4.5 py-3 font-space-heading text-[clamp(3.5rem,12vw,7.75rem)] leading-[0.92] font-bold tracking-[-0.055em] outline-none focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-6"
      >
        <svg
          aria-hidden="true"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
        >
          <rect
            x="0.5"
            y="0.5"
            width="99.8%"
            height="99.5%"
            rx="3"
            strokeWidth="1"
            strokeDasharray="4 4"
            className={cn(
              'transition-[stroke] duration-200 motion-reduce:transition-none',
              isCommitted ? 'stroke-transparent' : 'stroke-border group-hover:stroke-primary/45'
            )}
          />
          <rect
            x="0.5"
            y="0.5"
            width="99.8%"
            height="99.8%"
            rx="3"
            pathLength={100}
            strokeWidth="1.5"
            strokeDasharray={100}
            strokeDashoffset={isCommitted ? 0 : 100}
            className={cn(
              'stroke-primary transition-[stroke-dashoffset,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              isCommitted ? 'opacity-100' : 'opacity-0'
            )}
          />
        </svg>

        {CORNERS.map((corner) => (
          <span
            key={corner.id}
            aria-hidden="true"
            className={cn(
              'absolute z-10 h-1.5 w-1.5 rounded-[1px] border-[1.5px] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              isCommitted
                ? 'border-primary bg-primary'
                : 'border-border bg-background group-hover:border-primary',
              corner.classes
            )}
          />
        ))}

        <span aria-hidden="true" className={cn('relative', !isCommitted && 'text-transparent')}>
          <span
            className={isCommitted ? 'text-foreground' : undefined}
            style={isCommitted ? undefined : { WebkitTextStroke: '1.5px oklch(0.76 0 0)' }}
          >
            design
          </span>
          <span
            className={isCommitted ? 'text-primary' : undefined}
            style={isCommitted ? undefined : { WebkitTextStroke: '1.5px rgba(15, 118, 110, 0.42)' }}
          >
            Loop
          </span>
        </span>

        <span
          aria-hidden="true"
          style={{ WebkitMaskImage: maskImage, maskImage }}
          className={cn(
            'pointer-events-none absolute inset-x-4.5 inset-y-3 font-space-heading text-inherit opacity-0 transition-opacity duration-260 motion-reduce:transition-none group-focus-visible:opacity-100 group-hover:opacity-100',
            isCommitted && 'opacity-100'
          )}
        >
          design<span className="text-primary">Loop</span>
        </span>
      </button>
    </section>
  );
}
