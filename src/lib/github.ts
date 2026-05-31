const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'Thufailahamed';
const GITHUB_API = 'https://api.github.com';

export async function getGitHubUser() {
  const res = await fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}`, {
    next: { revalidate: 3600 },
    headers: { Accept: 'application/vnd.github.v3+json' },
  });
  if (!res.ok) return null;
  return res.json();
}

export async function getGitHubRepos() {
  const res = await fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
    next: { revalidate: 3600 },
    headers: { Accept: 'application/vnd.github.v3+json' },
  });
  if (!res.ok) return [];
  return res.json();
}

export async function getGitHubStats() {
  const [user, repos] = await Promise.all([getGitHubUser(), getGitHubRepos()]);

  if (!user) return null;

  const languages: Record<string, number> = {};
  for (const repo of repos) {
    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + 1;
    }
  }

  const totalStars = repos.reduce((sum: number, r: { stargazers_count: number }) => sum + r.stargazers_count, 0);

  return {
    publicRepos: user.public_repos,
    stars: totalStars,
    followers: user.followers,
    languages,
    recentActivity: repos.filter(
      (r: { pushed_at: string }) =>
        new Date(r.pushed_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    ).length,
    avatarUrl: user.avatar_url,
    profileUrl: user.html_url,
  };
}
