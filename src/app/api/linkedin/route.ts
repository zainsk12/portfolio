import type { LinkedInPost } from "@/types";

export const revalidate = 0;

interface AuthorPage {
  elements: {
    id: string;
    author: string;
    visibility: string;
    lifecycleState: string;
    commentary?: string;
    createdAt: number;
    publishedAt?: number;
    content?: { article?: { title?: string } };
  }[];
  paging: { start: number; count: number; links?: { rel: string }[] };
}

export async function GET() {
  const token = process.env.LINKEDIN_ACCESS_TOKEN;
  const author = process.env.LINKEDIN_PERSON_URN;
  const version = process.env.LINKEDIN_API_VERSION;
  if (!token || !author || !version) return Response.json({ status: "unconnected", posts: [] });
  try {
    let start = 0;
    const posts: LinkedInPost[] = [];
    do {
      const params = new URLSearchParams({
        q: "author", author, viewContext: "READER", sortBy: "CREATED", start: String(start), count: "10",
      });
      const result = await fetch(`https://api.linkedin.com/rest/posts?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`, "LinkedIn-Version": version,
          "X-Restli-Protocol-Version": "2.0.0", "X-RestLi-Method": "FINDER",
        },
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(10000),
      });
      if (!result.ok) throw new Error("LinkedIn unavailable");
      const page: AuthorPage = await result.json();
      for (const post of page.elements) {
        if (post.author !== author || post.visibility !== "PUBLIC" || post.lifecycleState !== "PUBLISHED") continue;
        if (!/^urn:li:(share|ugcPost):\d+$/.test(post.id)) continue;
        posts.push({
          url: `https://www.linkedin.com/feed/update/${post.id}/`,
          text: post.commentary?.trim() || post.content?.article?.title || "View this LinkedIn update",
          publishedAt: post.publishedAt ?? post.createdAt,
        });
        if (posts.length === 4) break;
      }
      if (!page.paging.links?.some((link) => link.rel === "next") || page.paging.count <= 0) break;
      start += page.paging.count;
    } while (posts.length < 4);
    return Response.json({ status: "connected", posts });
  } catch {
    return Response.json({ error: "LinkedIn unavailable" }, { status: 503 });
  }
}
