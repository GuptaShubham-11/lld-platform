import { HugeiconsIcon } from '@hugeicons/react';
import { Skeleton } from '../ui/skeleton';
import { SearchVisualIcon } from '@hugeicons/core-free-icons';
import { Textarea } from '../ui/textarea';

interface ProblemLoadingSkeletonProps {
  count?: number;
}

export function ProblemLoadingSkeleton({ count = 6 }: ProblemLoadingSkeletonProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <div className="relative w-full flex items-center justify-center">
        <HugeiconsIcon
          icon={SearchVisualIcon}
          className="absolute left-4 size-6 text-muted-foreground"
        />

        <Textarea
          title="Click, Edit and Search Query"
          defaultValue={'Good Problems On System Design'}
          rows={2}
          placeholder="Search Your Query Here"
          className="
            bg-transparent
            font-semibold
            p-4
            pl-12
            text-center
            text-xl
            sm:text-2xl
            md:text-2xl
            font-space-heading
            border-none
            focus-visible:ring-0
            text-balance
          "
        />
      </div>
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} className="flex h-52 flex-col p-4 bg-secondary rounded-lg" />
      ))}
    </div>
  );
}
