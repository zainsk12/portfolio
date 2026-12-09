import { getGitHubFeed } from "@/services/github/github";

export const revalidate = 0;

export async function GET() {
  try {
    return Response.json(await getGitHubFeed());
  } catch {
    return Response.json({ error: "GitHub unavailable" }, { status: 503 });
  }
}
