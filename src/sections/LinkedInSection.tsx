import { Reveal } from "@/components/animations/Reveal";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { featuredPostLinks } from "@/data/linkedin";

async function getEmbedUrl(link: string) {
  try {
    let url = new URL(link);
    if (url.origin === "https://lnkd.in" && /^\/p\/[\w-]+\/?$/.test(url.pathname)) {
      const response = await fetch(url.href, {
        redirect: "manual",
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(5000),
      });
      const location = response.headers.get("location");
      if (!location || response.status < 300 || response.status >= 400) return null;
      url = new URL(location, url);
    }

    if (!["https://www.linkedin.com", "https://linkedin.com"].includes(url.origin)) return null;
    const urn = url.pathname.match(/urn:li:(ugcPost|share|activity):(\d+)/)
      ?? url.pathname.match(/-(ugcPost|share|activity)-(\d+)(?:-|\/|$)/);
    return urn ? `https://www.linkedin.com/embed/feed/update/urn:li:${urn[1]}:${urn[2]}` : null;
  } catch {
    return null;
  }
}

export default async function LinkedInSection() {
  const posts = await Promise.all(featuredPostLinks.slice(0, 4).map(async (link) => ({
    link, embedUrl: await getEmbedUrl(link),
  })));

  return (
    <section id="linkedin" aria-labelledby="linkedin-heading" className="py-24 md:py-32 border-b-[2.5px] border-[var(--border-color)] bg-[var(--bg)]">
      <div className="container-max px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5 mb-12">
            <h2 id="linkedin-heading" className="font-heading text-section-title leading-[0.95] uppercase text-[var(--ink)]">
              LinkedIn <span className="text-[var(--red)]">Posts.</span>
            </h2>
            <a href={SOCIAL_LINKS.linkedinPosts} target="_blank" rel="noopener noreferrer" className="outline-button">
              All LinkedIn activity ↗
            </a>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map(({ link, embedUrl }, index) => (
            <article key={link} className="min-w-0 flex flex-col border-[2.5px] border-[var(--border-color)] brutal-shadow">
              {embedUrl && (
                <iframe src={embedUrl} title={`Featured LinkedIn post ${index + 1} by Md. Zain Shaikh`}
                  loading="lazy" allowFullScreen className="block w-full h-[560px] bg-white border-0" />
              )}
              <div className="p-4">
                <a href={link} target="_blank" rel="noopener noreferrer" className="outline-button"
                  aria-label={`Read featured post ${index + 1} on LinkedIn`}>Read post on LinkedIn ↗</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
