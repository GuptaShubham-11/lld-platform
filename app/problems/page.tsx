'use client';

import { useQuery } from '@tanstack/react-query';
import { Container } from '@/components/core/container';
import { ProblemCard } from '@/components/problem/problem-card';
import { ProblemEmptyState } from '@/components/problem/problem-empty-state';
import { ProblemLoadingSkeleton } from '@/components/problem/problem-loading-skeleton';
import { axiosInstance } from '@/lib/axios-instance';

interface ApiProblem {
  id: string;
  title: string;
  description: string;
  difficulty: string;
}

interface ProblemsResponse {
  success: boolean;
  message: string;
  data: ApiProblem[];
}

const PROBLEMS_QUERY_KEY = ['problems'];

async function fetchProblems(): Promise<ApiProblem[]> {
  const res = await axiosInstance<ProblemsResponse>('/api/v1/problems');
  return res.data.data;
}

export default function ProblemsPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: PROBLEMS_QUERY_KEY,
    queryFn: fetchProblems,
  });

  return (
    <Container className="max-w-6xl py-12 px-4">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h1 className="font-space-heading text-2xl text-balance max-w-lg font-bold tracking-tight text-foreground sm:text-4xl">
          Choose a problem, design your solution
        </h1>
      </div>

      {isLoading ? (
        <ProblemLoadingSkeleton count={6} />
      ) : isError ? (
        <ProblemEmptyState
          title="Failed to load problems"
          description={(error as Error)?.message ?? 'Please try again later.'}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data?.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))}
        </div>
      )}
    </Container>
  );
}
