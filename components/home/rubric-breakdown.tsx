'use client';

import { cn } from '@/lib/utils';
import { CheckIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

interface Criterion {
  score: number;
  strengths: string[];
  improvements: string[];
}

interface RubricBreakdownProps {
  classDesign: Criterion;
  solidPrinciples: Criterion;
  tradeOffAnalysis: Criterion;
  extensibility: Criterion;
  className?: string;
}

function ScoreBar({ score }: { score: number }) {
  const barColor = score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-amber-500' : 'bg-rose-500';

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={cn('h-2 rounded-full transition-all', barColor)}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="w-8 text-right text-xs font-medium text-muted-foreground">{score}</span>
    </div>
  );
}

function CriterionCard({
  label,
  weight,
  criterion,
}: {
  label: string;
  weight: number;
  criterion: Criterion;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-space-heading text-sm font-semibold text-foreground">{label}</h4>
        <span className="text-xs text-muted-foreground">weight {weight}%</span>
      </div>

      <ScoreBar score={criterion.score} />

      {criterion.strengths.length > 0 && (
        <div className="mt-3 space-y-1">
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Strengths</p>
          <ul className="space-y-1">
            {criterion.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                <HugeiconsIcon
                  icon={CheckIcon}
                  size={12}
                  className="mt-0.5 shrink-0 text-emerald-500"
                />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {criterion.improvements.length > 0 && (
        <div className="mt-2 space-y-1">
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">Improve</p>
          <ul className="space-y-1">
            {criterion.improvements.map((imp, i) => (
              <li key={i} className="text-xs text-muted-foreground">
                {imp}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function RubricBreakdown({
  classDesign,
  solidPrinciples,
  tradeOffAnalysis,
  extensibility,
  className,
}: RubricBreakdownProps) {
  return (
    <div className={cn('grid gap-3 sm:grid-cols-2', className)}>
      <CriterionCard label="Class Design" weight={30} criterion={classDesign} />
      <CriterionCard label="SOLID Principles" weight={25} criterion={solidPrinciples} />
      <CriterionCard label="Trade-off Analysis" weight={20} criterion={tradeOffAnalysis} />
      <CriterionCard label="Extensibility" weight={25} criterion={extensibility} />
    </div>
  );
}
