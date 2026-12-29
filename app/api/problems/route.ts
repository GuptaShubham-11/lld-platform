import { NextRequest, NextResponse } from 'next/server';
import { and, count, desc, eq, ilike, or, sql } from 'drizzle-orm';
import { db } from '@/lib/db';
import type { SelectProblem } from '@/lib/db/schema';
import { problems } from '@/lib/db/schema';
import { querySchema } from '@/lib/validations/problem';

export async function GET(request: NextRequest) {
  try {
    const parsed = querySchema.safeParse(
      Object.fromEntries(request.nextUrl.searchParams.entries())
    );

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid query parameters',
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { page, limit, difficulty, search } = parsed.data;

    let where;
    if (difficulty && search && search !== 'Good Problems On System Design') {
      where = and(
        eq(problems.difficulty, difficulty),
        or(ilike(problems.title, `%${search}%`), ilike(problems.description, `%${search}%`))
      );
    } else if (difficulty) {
      where = eq(problems.difficulty, difficulty);
    } else if (search && search !== 'Good Problems On System Design') {
      where = or(ilike(problems.title, `%${search}%`), ilike(problems.description, `%${search}%`));
    }

    const [{ count: total }] = await db.select({ count: count() }).from(problems).where(where);

    const offset = (page - 1) * limit;
    const baseQuery = db.select().from(problems).where(where).limit(limit).offset(offset);

    // No filter applied: return problems in random order.
    const rows =
      difficulty === undefined && search === undefined
        ? await baseQuery.orderBy(sql`random()`)
        : await baseQuery.orderBy(desc(problems.createdAt));

    let suggestions: SelectProblem[] = [];
    if (rows.length === 0 && where !== undefined) {
      suggestions = await db
        .select()
        .from(problems)
        .orderBy(sql`random()`)
        .limit(limit);
    }

    return NextResponse.json(
      {
        success: true,
        message: rows.length ? 'Problems fetched successfully' : 'No matches — showing suggestions',
        data: rows,
        pagination: {
          page,
          limit,
          total: Number(total),
          totalPages: Math.ceil(Number(total) / limit),
        },
        ...(suggestions.length ? { suggestions } : {}),
      },
      { status: 200 }
    );
  } catch {
    // console.error('Error fetching problem:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal Server Error',
      },
      { status: 500 }
    );
  }
}
