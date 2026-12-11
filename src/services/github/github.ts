import { GITHUB_USERNAME } from "@/data/portfolio";
import { withReadmeExcerpt } from "./readme";
import type { GitHubFeed, GitHubRepo } from "@/types";

async function githubFetch<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}${path}`, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "zain-shaikh-portfolio" },
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("GitHub unavailable");
  return response.json();
}

interface PublicProfile {
  public_repos: number;
  followers: number;
  following: number;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
}

export async function getGitHubFeed(): Promise<GitHubFeed> {
  const fetchPage = (page: number) =>
    githubFetch<GitHubRepo[]>(`/repos?type=owner&sort=full_name&per_page=100&page=${page}`);
  const [user, first] = await Promise.all([githubFetch<PublicProfile>(""), fetchPage(1)]);
  const all = [...first];
  let batch = first;
  for (let page = 2; batch.length === 100; page++) {
    batch = await fetchPage(page);
    all.push(...batch);
  }
  const repos = [...new Map(all.map((repo) => [repo.id, repo])).values()];
  const displayed = repos.sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  return {
    stats: {
      totalRepos: user.public_repos,
      totalStars: repos.reduce((total, repo) => total + repo.stargazers_count, 0),
      totalForks: repos.reduce((total, repo) => total + repo.forks_count, 0),
      followers: user.followers,
      following: user.following,
      name: user.name || GITHUB_USERNAME,
      bio: user.bio || "",
      avatarUrl: user.avatar_url,
      profileUrl: user.html_url,
    },
    repos: await Promise.all(displayed.map(withReadmeExcerpt)),
  };
}
