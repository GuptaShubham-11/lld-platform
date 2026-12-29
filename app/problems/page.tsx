'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDebounce } from 'use-debounce';
import { cn } from 'cn';
import { Container } from '@/components/core/container';
import { ProblemCard } from '@/components/problem/problem-card';
import { ProblemEmptyState } from '@/components/problem/problem-empty-state';
import { ProblemLoadingSkeleton } from '@/components/problem/problem-loading-skeleton';
import { ProblemPagination } from '@/components/problem/problem-pagination';
import { Textarea } from '@/components/ui/textarea';
import { HugeiconsIcon } from '@hugeicons/react';
import { SearchVisualIcon } from '@hugeicons/core-free-icons';
import { axiosInstance } from '@/lib/axios-instance';
import { AddProblemDialog } from '@/components/problem/add-problem-dialog';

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
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

const DEFAULT_QUERY = 'Good Problems On System Design';
const PAGE_SIZE = 10;
const PROBLEMS_QUERY_KEY = ['problems'];

async function fetchProblems(
  query: string,
  page: number,
  signal?: AbortSignal
): Promise<ProblemsResponse> {
  const res = await axiosInstance<ProblemsResponse>('/api/problems', {
    method: 'GET',
    params: { search: query, page, limit: PAGE_SIZE },
    signal,
  });
  return res.data;
}

function ProblemsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageParam = searchParams.get('page');
  const page = Math.max(1, Number(pageParam) || 1);

  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [debouncedQuery] = useDebounce(query, 1000);

  const previousQuery = useRef(debouncedQuery);
  useEffect(() => {
    if (previousQuery.current === debouncedQuery) return;
    previousQuery.current = debouncedQuery;
    if (page !== 1) router.replace('/problems');
  }, [debouncedQuery, page, router]);

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: [PROBLEMS_QUERY_KEY, debouncedQuery, page],
    queryFn: ({ signal }) => fetchProblems(debouncedQuery, page, signal),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });

  const problems = data?.data ?? [];
  const totalPages = data?.pagination?.totalPages ?? 1;

  return (
    <Container className="flex flex-col gap-4 p-4 my-8">
      {isLoading ? (
        <ProblemLoadingSkeleton count={PAGE_SIZE} />
      ) : isError ? (
        <ProblemEmptyState
          title="Failed To Load Problems"
          description={(error as Error)?.message ?? 'Please Try Again Later.'}
        />
      ) : (
        <>
          <div
            className={cn(
              'grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center justify-center transition-opacity',
              isFetching ? 'pointer-events-none opacity-70' : ''
            )}
          >
            <div className="relative w-full flex items-center justify-center max-h-52 h-full rounded-lg">
              <HugeiconsIcon
                icon={SearchVisualIcon}
                className="absolute left-4 size-6 text-muted-foreground"
              />
              <Textarea
                title="Click, Edit and Search Query"
                disabled={isFetching || isLoading}
                value={query}
                rows={2}
                placeholder="Search Your Query Here"
                onChange={(e) => setQuery(e.target.value)}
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
            {problems.map((problem) => (
              <ProblemCard key={problem.id} problem={problem} />
            ))}

            <ProblemPagination page={page} totalPages={totalPages} />
          </div>
        </>
      )}
    </Container>
  );
}

export default function ProblemsPage() {
  return (
    <Suspense fallback={<ProblemLoadingSkeleton count={PAGE_SIZE} />}>
      <ProblemsContent />
    </Suspense>
  );
}
