import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { HugeiconsIcon } from '@hugeicons/react';
import { SearchIcon, RefreshCwIcon } from '@hugeicons/core-free-icons';

interface ProblemEmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ProblemEmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: ProblemEmptyStateProps) {
  return (
    <div className={cn('flex h-64 flex-col items-center justify-center gap-4 text-center', 'py-8')}>
      <div className="rounded-full bg-muted/50 p-4">
        <HugeiconsIcon
          icon={SearchIcon}
          size={32}
          className="text-muted-foreground"
          strokeWidth={1.5}
        />
      </div>

      <div className="space-y-1">
        <h3 className="font-space-heading text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground max-w-md">{description}</p>
      </div>

      {actionLabel && onAction && (
        <Button variant="outline" onClick={onAction} className="gap-2">
          <HugeiconsIcon icon={RefreshCwIcon} size={16} />
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
