import { NextResponse } from 'next/server';
import { getGitHubStats } from '@/lib/github';
import projects from '@/data/projects';
import SKILL_DATA from '@/data/skills';
import experiences from '@/data/experience';
import achievements from '@/data/achievements';
import type { PortfolioStats } from '@/types';

export async function GET() {
  try {
    const github = await getGitHubStats();

    // Count total unique skills
    const totalSkills = SKILL_DATA.reduce(
      (sum, cat) => sum + cat.skills.length,
      0
    );

    // Calculate years of experience from earliest experience
    const totalProjects = projects.length;

    // Parse earliest period start to compute years
    let earliestYear = Infinity;
    for (const exp of experiences) {
      const match = exp.period.match(/\d{4}/);
      if (match) {
        const year = parseInt(match[0], 10);
        if (year < earliestYear) earliestYear = year;
      }
    }
    const currentYear = new Date().getFullYear();
    const experienceYears = earliestYear !== Infinity ? currentYear - earliestYear : 0;

    const certifications = achievements.length;

    const stats: PortfolioStats = {
      github,
      totalProjects,
      totalSkills,
      experienceYears,
      certifications,
    };

    return NextResponse.json(stats, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    });
  } catch (err) {
    console.error('Stats API error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
