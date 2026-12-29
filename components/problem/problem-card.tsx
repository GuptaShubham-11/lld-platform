import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Timer02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: string;
}

interface ProblemCardProps {
  problem: Problem;
  className?: string;
}

const difficultyColors: Record<string, string> = {
  easy: 'text-emerald-600',
  medium: 'text-amber-600',
  hard: ' text-rose-600',
};

const estimateTime = (difficulty: string): number => {
  const d = difficulty?.toLowerCase();
  if (d === 'easy') return 60;
  if (d === 'hard') return 180;
  return 120;
};

function truncateDescription(description: string, maxLen = 160): string {
  if (description.length <= maxLen) return description;

  const truncated = description.slice(0, maxLen - 1);
  const lastSpace = truncated.lastIndexOf(' ');

  return truncated.slice(0, lastSpace > 0 ? lastSpace : maxLen - 1) + '…';
}

export function ProblemCard({ problem, className }: ProblemCardProps) {
  const difficultyClass =
    difficultyColors[problem.difficulty] ?? 'bg-secondary text-secondary-foreground';

  return (
    <Link href={`/problems/${problem.id}`} className="block relative">
      <article
        className={cn(
          'group flex h-full flex-col gap-2 rounded-lg border border-border bg-secondary p-4 hover:bg-secondary/60',
          className
        )}
      >
        <header className="flex items-start justify-between gap-2">
          <h3
            className={cn(
              'font-space-heading text-balance  capitalize font-semibold tracking-tight text-foreground'
            )}
          >
            {problem.title}
          </h3>
        </header>

        <p
          title={problem.description}
          className={cn('text-sm leading-relaxed text-muted-foreground', 'line-clamp-4')}
        >
          {truncateDescription(problem.description)}
        </p>

        <footer className="mt-auto flex items-center gap-1 pt-2">
          <HugeiconsIcon icon={Timer02Icon} size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {estimateTime(problem.difficulty)} min
          </span>

          <span
            className={cn(
              'ml-auto text-xs font-medium transition-opacity capitalize',
              difficultyClass
            )}
          >
            {problem.difficulty}
          </span>
        </footer>
      </article>
    </Link>
  );
}
