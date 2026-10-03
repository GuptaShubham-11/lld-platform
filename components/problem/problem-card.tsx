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
  if (d === 'easy') return 20;
  if (d === 'hard') return 60;
  return 45;
};

function truncateDescription(description: string, maxLen = 160): string {
  if (description.length <= maxLen) return description;

  const sentences = description.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);

  let snippet = '';
  for (const sentence of sentences) {
    if (snippet.length + sentence.length + 1 > maxLen) break;
    snippet += (snippet ? ' ' : '') + sentence;
  }

  return snippet || description.slice(0, maxLen) + '…';
}

export function ProblemCard({ problem, className }: ProblemCardProps) {
  const difficultyClass =
    difficultyColors[problem.difficulty] ?? 'bg-secondary text-secondary-foreground';

  return (
    <Link href={`/problems/${problem.id}`} className="block">
      <article
        className={cn(
          'group flex h-full flex-col gap-2 rounded-lg border border-border bg-secondary p-4',
          className
        )}
      >
        <header className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              'font-space-heading text-base capitalize font-semibold tracking-tight text-foreground sm:text-lg'
            )}
          >
            {problem.title}
          </h3>
        </header>

        <p className={cn('text-sm leading-relaxed text-muted-foreground', 'line-clamp-3')}>
          {truncateDescription(problem.description)}
        </p>

        <footer className="mt-auto flex items-center gap-2 pt-2">
          <HugeiconsIcon icon={Timer02Icon} size={16} className="text-muted-foreground" />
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
