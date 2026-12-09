"use client";

import { useFeed } from "@/components/useFeed";
import type { LinkedInPost } from "@/types";
import { Reveal } from "@/components/animations/Reveal";
import { SOCIAL_LINKS } from "@/data/portfolio";

export default function LinkedInSection() {
  const { data, failed } = useFeed<{ status: "connected" | "unconnected"; posts: LinkedInPost[] }>("/api/linkedin");
  const posts = data?.posts ?? [];
  return (
    <section id="linkedin" className="py-24 md:py-32 relative border-b-[2.5px] border-[var(--border-color)] bg-[var(--bg)]">
      <div className="container-max px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5 mb-12">
            <h2 className="font-heading text-section-title leading-[0.95] uppercase text-[var(--ink)]">
              LinkedIn <span className="text-[var(--red)]">Posts.</span>
            </h2>
            <a href={SOCIAL_LINKS.linkedinPosts} target="_blank" rel="noopener noreferrer" className="outline-button">
              All LinkedIn activity ↗
            </a>
          </div>
        </Reveal>
        {failed && <p role="status" className="mb-6">LinkedIn updates are temporarily unavailable.{posts.length > 0 && " Showing the last successful update."}</p>}
        {!failed && posts.length === 0 && <p role="status" className="mb-6">
          {!data ? "Loading posts…" : data.status === "unconnected" ? "Read my latest posts on LinkedIn." : "No public posts yet."}
        </p>}
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map(({ url, text, publishedAt }) => (
            <Reveal key={url} className="border-[2.5px] border-[var(--border-color)] p-6 md:p-8 brutal-shadow flex flex-col items-start">
              <time dateTime={new Date(publishedAt).toISOString()} className="font-mono text-xs mb-4">{new Date(publishedAt).toLocaleDateString("en-IN")}</time>
              <p className="font-mono text-sm leading-relaxed mb-6 flex-1 whitespace-pre-line line-clamp-6">{text}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className="outline-button">
                Read post on LinkedIn ↗
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
