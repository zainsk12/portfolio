/* eslint-disable @next/next/no-img-element */
"use client";

import { Reveal } from "@/components/animations/Reveal";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 relative border-b-[2.5px] border-[var(--border-color)] bg-[var(--bg)] overflow-hidden">
      {/* Giant faded number background */}
      <div className="absolute top-0 right-0 font-heading text-[clamp(120px,25vw,300px)] text-[var(--ink)] opacity-[0.03] leading-none select-none pointer-events-none">
        01
      </div>

      <div className="container-max px-6 md:px-10 relative z-10">
        <Reveal>
          <h2 className="font-heading text-section-title leading-[0.95] tracking-[-0.02em] uppercase text-[var(--ink)] mb-12">
            About <span className="text-[var(--red)]">Me.</span>
          </h2>
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column: Image/Visual */}
          <Reveal className="w-full lg:w-5/12 flex-shrink-0" direction="up">
            <div className="w-full aspect-[4/5] border-[2.5px] border-[var(--border-color)] bg-[var(--ink)] relative overflow-hidden group brutal-shadow hover:translate-x-[-4px] hover:translate-y-[-4px] transition-transform duration-200">
              {/* Halftone pattern / placeholder */}
              <div className="absolute inset-0 opacity-[0.1] bg-graph-paper" />
              <div className="absolute inset-0 grid place-items-center font-heading text-[clamp(5rem,14vw,12rem)] text-white">ZS</div>
            </div>
          </Reveal>

          {/* Right Column: Editorial Text */}
          <Reveal className="w-full lg:w-7/12 flex flex-col justify-center" direction="up" delay={0.2}>
            <div className="space-y-6">
              <p className="font-mono text-base md:text-lg text-[var(--ink)] leading-[1.8]">
                I’m Md. Zain Shaikh, a final-year Computer Engineering student at MET BKC Institute of Engineering, Nashik (SPPU). I expect to graduate in 2027.
              </p>
              
              <p className="font-mono text-sm md:text-base text-[var(--muted)] leading-[1.8]">
                I co-founded UpKeep by Austrum, a home-maintenance platform in Nashik. I work on its development, deployment, and technical operations.
              </p>

              <p className="font-mono text-sm md:text-base text-[var(--muted)] leading-[1.8]">
                My internships covered React web development and Android development with Java. My recent projects include an AI interview coach and a personalized study planner.
              </p>

              <div className="pt-8 border-t-[2.5px] border-[var(--border-color)] mt-8 flex flex-wrap gap-4">
                {[
                  "Full-Stack Web",
                  "AI Applications",
                  "Android Development",
                  "Nashik, India"
                ].map((tag) => (
                  <span key={tag} className="font-mono text-[10px] uppercase tracking-widest border-[1.5px] border-[var(--border-color)] px-3 py-1.5 text-[var(--ink)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
