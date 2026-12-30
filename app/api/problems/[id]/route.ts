import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';

import { db } from '@/lib/db';
import { problems } from '@/lib/db/schema';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'Problem ID is required' },
        { status: 400 }
      );
    }

    const question = await db.select().from(problems).where(eq(problems.id, id)).limit(1);

    if (question.length === 0) {
      return NextResponse.json({ success: false, message: 'Problem not found' }, { status: 404 });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Problem fetched successfully',
        data: question[0],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching problem:', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
