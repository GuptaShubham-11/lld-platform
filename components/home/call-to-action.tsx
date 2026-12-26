import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRightIcon, YoutubeIcon } from '@hugeicons/core-free-icons';
import { RoadmapPreview } from './image-preview';

const problems = [
  {
    href: '/problems',
    name: 'Design a rate limiter',
    tag: 'Medium · 35m',
    youtube: 'https://www.youtube.com/results?search_query=design+a+rate+limiter+low+level+design',
  },
  {
    href: '/problems',
    name: 'Design a vending machine',
    tag: 'Medium · 45m',
    youtube:
      'https://www.youtube.com/results?search_query=design+a+vending+machine+low+level+design',
  },
  {
    href: '/problems',
    name: 'Design an AI orchestration router',
    tag: 'Hard · 45m',
    youtube:
      'https://www.youtube.com/results?search_query=design+an+AI+orchestration+router+system+design',
  },
  {
    href: '/problems',
    name: 'Design a parking lot',
    tag: 'Medium · 40m',
    youtube: 'https://www.youtube.com/results?search_query=design+a+parking+lot+low+level+design',
  },
  {
    href: '/problems',
    name: 'Design an LRU cache',
    tag: 'Easy · 25m',
    youtube: 'https://www.youtube.com/results?search_query=design+an+LRU+cache+low+level+design',
  },
  {
    href: '/problems',
    name: 'Design an elevator system',
    tag: 'Hard · 50m',
    youtube:
      'https://www.youtube.com/results?search_query=design+an+elevator+system+low+level+design',
  },
  {
    href: '/problems',
    name: 'Design a library management system',
    tag: 'Medium · 40m',
    youtube:
      'https://www.youtube.com/results?search_query=design+a+library+management+system+low+level+design',
  },
];

export function CallToAction() {
  return (
    <section
      aria-label="Call to action"
      className="relative mb-8 overflow-hidden px-2 py-10 sm:px-12 sm:py-14"
    >
      {/* Subtle architectural corner ticks */}
      <span
        aria-hidden="true"
        className="absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-border"
      />
      <span
        aria-hidden="true"
        className="absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-border"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-border"
      />
      <span
        aria-hidden="true"
        className="absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-border"
      />

      <div>
        <h2 className="font-space-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          The loop that helps you improve.
        </h2>

        <p className="mt-4 text-sm max-w-2xl leading-6 text-muted-foreground sm:text-base text-balance">
          Pick a real-world problem, sketch your classes and trade-offs, and get instant AI feedback
          on where your design breaks and how to fix it.
        </p>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-[minmax(420px,1.1fr)_minmax(0,0.9fr)] lg:gap-16 mt-8">
        <nav aria-label="Quick start problems" className="mt-4 grid border-t border-border">
          {problems.map((problem) => (
            <div
              key={problem.name}
              className="group flex min-h-11 items-center gap-3 border-b border-border px-2 transition-colors hover:bg-secondary motion-reduce:transition-none"
            >
              <Link
                href={problem.href}
                className="flex min-w-0 flex-1 items-center gap-2 rounded-sm py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <span className="truncate text-sm font-medium text-foreground">{problem.name}</span>
                <HugeiconsIcon
                  icon={ArrowRightIcon}
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-0.75 motion-reduce:transition-none"
                />
              </Link>
              <span className="shrink-0 font-geist-mono text-xs text-muted-foreground">
                {problem.tag}
              </span>
              <a
                href={problem.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${problem.name} videos on YouTube`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <HugeiconsIcon icon={YoutubeIcon} size={16} aria-hidden="true" />
              </a>
            </div>
          ))}
        </nav>

        <RoadmapPreview />
      </div>
    </section>
  );
}
