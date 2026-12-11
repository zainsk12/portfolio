import { GITHUB_USERNAME } from "@/data/portfolio";
import type { GitHubRepo } from "@/types";

// Use introductory prose only. Setup commands, badges, and screenshots are common in READMEs.
function introductoryParagraph(markdown: string): string | undefined {
  const intro = markdown.slice(0, 16_384).replace(/\r\n?/g, "\n")
    .replace(/^---\n[\s\S]*?\n---(?:\n|$)/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .split(/^#{1,6}\s+(?:installation|setup|quick[ -]start|usage|getting started|features|license)\b/im, 1)[0]
    .replace(/^`{3,}[^\n]*\n[\s\S]*?^`{3,}[^\n]*$/gm, "")
    .replace(/!\[[^\]]*\]\([^\n)]*\)/g, "")
    .replace(/<[^>]+>/g, "");

  for (const block of intro.split(/\n\s*\n/)) {
    const text = block.split("\n")
      .filter((line) => !/^\s*(?:#|\||!\[|[-*+]\s|[-=_]{3,}\s*$)/.test(line))
      .join(" ").replace(/\[([^\]]*)\]\([^\n)]*\)/g, "$1")
      .replace(/(?:\*\*|__|`)/g, "").replace(/^>\s*/, "").replace(/\s+/g, " ").trim();
    if (/\S\s+\S/.test(text) && !/^https?:\/\//i.test(text)) return text;
  }
}

export async function withReadmeExcerpt(repo: GitHubRepo): Promise<GitHubRepo> {
  if (repo.description?.trim()) return repo;
  try {
    const endpoint = `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(repo.name)}/readme`;
    const response = await fetch(endpoint, {
      headers: { Accept: "application/vnd.github.raw+json", "User-Agent": "zain-shaikh-portfolio" },
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const readmeExcerpt = introductoryParagraph(await response.text());
      if (readmeExcerpt) return { ...repo, readmeExcerpt };
    }
  } catch {
    // A missing or unavailable README should not hide the repository or its stats.
  }
  return repo;
}
