export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  techStack: string[];
  featured: boolean;
  order: number;
  category: "FullStack" | "Frontend" | "Other";
  clientWork?: boolean;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  fork: boolean;
  updated_at: string;
}

export interface GitHubStats {
  totalRepos: number;
  totalStars: number;
  totalForks: number;
  followers: number;
  following: number;
  name: string;
  bio: string;
  avatarUrl: string;
  profileUrl: string;
}


export interface GitHubFeed {
  repos: GitHubRepo[];
  stats: GitHubStats;
}

export interface LinkedInPost {
  url: string;
  text: string;
  publishedAt: number;
}
