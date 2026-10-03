import { HugeiconsIcon } from '@hugeicons/react';
import { CircleIcon } from '@hugeicons/core-free-icons';
import { Skeleton } from '../ui/skeleton';

interface ProblemLoadingSkeletonProps {
  count?: number;
}

export function ProblemLoadingSkeleton({ count = 6 }: ProblemLoadingSkeletonProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex h-56 flex-col p-4 bg-secondary rounded-lg">
          <Skeleton className="h-8 rounded-lg bg-background" />
          <Skeleton className="mt-4 h-32 rounded-lg bg-background" />
          <div className="mt-4 flex items-center justify-between gap-2">
            <Skeleton className="h-4 w-16 rounded-lg bg-background" />
            <Skeleton className="h-4 w-16 rounded-lg bg-background" />
          </div>
        </div>
      ))}
    </div>
  );
}
