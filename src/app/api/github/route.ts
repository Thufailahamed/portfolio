import { NextResponse } from 'next/server';
import { getGitHubStats } from '@/lib/github';

export async function GET() {
  try {
    const stats = await getGitHubStats();

    if (!stats) {
      return NextResponse.json(
        { error: 'Failed to fetch GitHub stats' },
        { status: 502 }
      );
    }

    return NextResponse.json(stats, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    });
  } catch (err) {
    console.error('GitHub API error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
