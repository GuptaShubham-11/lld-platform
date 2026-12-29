'use client';

import { useSearchParams } from 'next/navigation';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { cn } from 'cn';

type PageItem = number | 'ellipsis';

interface ProblemPaginationProps {
  page: number;
  totalPages: number;
  className?: string;
}

function getVisiblePages(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (page <= 3) {
    return [1, 2, 3, 'ellipsis', totalPages];
  }

  if (page >= totalPages - 2) {
    return [1, 'ellipsis', totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, 'ellipsis', page - 1, page, page + 1, 'ellipsis', totalPages];
}

function usePageHref() {
  const searchParams = useSearchParams();

  return (target: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (target > 1) {
      params.set('page', String(target));
    } else {
      params.delete('page');
    }
    const qs = params.toString();
    return qs ? `/problems?${qs}` : '/problems';
  };
}

export function ProblemPagination({ page, totalPages, className }: ProblemPaginationProps) {
  const hrefFor = usePageHref();

  if (totalPages <= 1) return null;

  const visiblePages = getVisiblePages(page, totalPages);

  return (
    <Pagination className={cn('mt-4', className)}>
      <PaginationContent>
        {page > 1 && (
          <PaginationItem>
            <PaginationPrevious href={hrefFor(page - 1)} />
          </PaginationItem>
        )}

        {visiblePages.map((item, index) =>
          item === 'ellipsis' ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <PaginationLink
                href={hrefFor(item)}
                isActive={item === page}
                aria-label={`Go to page ${item}`}
              >
                {item.toString().padStart(2, '0')}
              </PaginationLink>
            </PaginationItem>
          )
        )}

        {page < totalPages && (
          <PaginationItem>
            <PaginationNext href={hrefFor(page + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
