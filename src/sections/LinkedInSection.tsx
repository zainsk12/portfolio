import { Reveal } from "@/components/animations/Reveal";
import { SOCIAL_LINKS } from "@/data/portfolio";

const publicProfile = "https://in.linkedin.com/in/zain-shaikh-30j";

const posts = [
  {
    title: "Introducing IntervueX",
    summary: "A demo of the adaptive technical interview platform I built at ViCoDathon 2026, covering follow-up questions, an integrated coding workspace, and structured evaluation.",
    excerpt: "Built during ViCoDathon 2026",
  },
  {
    title: "ViCoDathon 2026",
    summary: "What I learned about rapid prototyping and AI-assisted development at the hackathon organized by AB Talks.",
    excerpt: "Excited to share that I participated in ViCoDathon 2026",
  },
  {
    title: "Eight AWS Educate badges",
    summary: "My learning update on completing eight badges across cloud infrastructure, operations, machine learning, and generative AI.",
    excerpt: "successfully completed 8 AWS Educate training badges",
  },
  {
    title: "Joining InternBoot",
    summary: "My announcement about starting a web development internship at InternBoot.",
    excerpt: "selected as a Web Development Intern at InternBoot",
  },
];

export default function LinkedInSection() {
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
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map(({ title, summary, excerpt }) => (
            <Reveal key={title} className="border-[2.5px] border-[var(--border-color)] p-6 md:p-8 brutal-shadow flex flex-col items-start">
              <h3 className="font-heading text-3xl uppercase mb-4">{title}</h3>
              <p className="font-mono text-sm leading-relaxed mb-6 flex-1">{summary}</p>
              <a href={`${publicProfile}#:~:text=${encodeURIComponent(excerpt)}`} target="_blank" rel="noopener noreferrer" className="outline-button">
                View on LinkedIn profile ↗
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
