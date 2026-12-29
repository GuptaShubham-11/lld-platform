import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { addProblemSchema } from '@/lib/validations/problem';
import { problems, users } from '@/lib/db/schema';
import { env } from '@/lib/env';

export async function POST(request: NextRequest) {
  try {
    const token = await getToken({ req: request, secret: env.NEXTAUTH_SECRET });

    if (!token?.id) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized Access!' },
        { status: 401 }
      );
    }

    const user = await db
      .select({ role: users.role })
      .from(users)
      .where(eq(users.id, token.id as string))
      .limit(1);

    if (user.length === 0 || !(user[0].role === 'admin' || user[0].role === 'superAdmin')) {
      return NextResponse.json(
        { success: false, message: 'Forbidden — only Admin or Super Admin can add problems' },
        { status: 403 }
      );
    }

    const body = await request.json();

    const parsed = addProblemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const {
      title,
      description,
      difficulty,
      requirements,
      questions,
      solutionArticleLink,
      explainationVideoLink,
    } = parsed.data;

    const existingProblem = await db.select().from(problems).where(eq(problems.title, title));

    if (existingProblem.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Problem already exists',
        },
        { status: 400 }
      );
    }

    const problem = await db
      .insert(problems)
      .values({
        title,
        description,
        difficulty,
        requirements,
        questions,
        solutionArticleLink,
        explainationVideoLink,
      })
      .returning();

    return NextResponse.json(
      {
        success: true,
        message: 'Problem added successfully',
        data: problem[0],
      },
      { status: 201 }
    );
  } catch {
    // console.error('Error adding problem:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal Server Error',
      },
      { status: 500 }
    );
  }
}
