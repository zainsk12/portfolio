"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/data/portfolio";


export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Inquiry from Portfolio",
    message: "",
  });
  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = `${form.message.trim()}

From ${form.name.trim()} (${form.email.trim()})`;
    window.location.href = `${SOCIAL_LINKS.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-[var(--bg)]">
      <div className="container-max px-6 md:px-10 relative z-10">

        {/* Section Number */}
        <div className="font-heading text-[180px] leading-none text-[var(--ink)] opacity-[0.04] select-none absolute -top-8 right-0 pointer-events-none">
          05
        </div>

        {/* Giant Header */}
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--red)] mb-4">
              — GET IN TOUCH
            </p>
            <h2 className="font-heading text-[clamp(60px,11vw,160px)] leading-[0.85] tracking-[-0.02em] uppercase text-[var(--ink)]">
              SAY HELLO<span className="text-[var(--red)]">.</span>
            </h2>
          </div>
        </Reveal>

        <motion.div
          className="flex flex-col lg:flex-row gap-0 border-[2.5px] border-[var(--border-color)] brutal-shadow"
        >

          {/* Left Info Panel */}
          <div className="w-full lg:w-1/3 p-8 border-b-[2.5px] lg:border-b-0 lg:border-r-[2.5px] border-[var(--border-color)] bg-[var(--yellow)] flex flex-col justify-between">
            <Reveal delay={0.1}>
              <div>
                <p className="font-mono text-sm text-[var(--ink)] leading-relaxed mb-8 font-bold uppercase">
                  Open to internships and full-time software roles.
                  <br /><br />
                  Based in Nashik, Maharashtra.
                </p>

                <div className="space-y-3">
                  {[
                    { label: CONTACT_EMAIL, href: SOCIAL_LINKS.email },
                    { label: "LINKEDIN", href: SOCIAL_LINKS.linkedin, external: true },
                    { label: "GITHUB", href: SOCIAL_LINKS.github, external: true },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      className="group flex items-center justify-between w-full font-mono text-xs uppercase tracking-widest px-4 py-3 border-[2.5px] border-[var(--border-color)] bg-white text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors cursor-none"
                    >
                      <span className={link.href === SOCIAL_LINKS.email ? "normal-case break-all" : undefined}>{link.label}</span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Response time badge */}
              <div className="mt-8 flex items-center gap-3">
                <span className="inline-block w-2 h-2 bg-green-500 animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink)]">
                  Open to relocating within India
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right: Form / Sending / Success */}
          <div className="w-full lg:w-2/3 bg-[var(--bg)] relative overflow-hidden">
            <AnimatePresence mode="wait">

              {/* ── IDLE FORM ── */}
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 h-full"
                >
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1 flex flex-col">
                        <label htmlFor="contact-name" className="font-mono text-[10px] uppercase tracking-widest text-[#555555] mb-2">NAME *</label>
                        <input
                          suppressHydrationWarning
                          id="contact-name"
                          type="text" name="name" value={form.name}
                          onChange={handleChange} required
                          placeholder=""
                          aria-label="Your name"
                          className="w-full px-4 py-3 bg-transparent border-b-[2.5px] border-[var(--border-color)] font-mono text-base text-[var(--ink)] placeholder:text-[#cccccc] focus:outline-none focus:bg-white focus:border-[var(--red)] transition-colors rounded-none cursor-none"
                        />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <label htmlFor="contact-email" className="font-mono text-[10px] uppercase tracking-widest text-[#555555] mb-2">EMAIL *</label>
                        <input
                          suppressHydrationWarning
                          id="contact-email"
                          type="email" name="email" value={form.email}
                          onChange={handleChange} required
                          placeholder=""
                          aria-label="Your email address"
                          className="w-full px-4 py-3 bg-transparent border-b-[2.5px] border-[var(--border-color)] font-mono text-base text-[var(--ink)] placeholder:text-[#cccccc] focus:outline-none focus:bg-white focus:border-[var(--red)] transition-colors rounded-none cursor-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="contact-subject" className="font-mono text-[10px] uppercase tracking-widest text-[#555555] mb-2">SUBJECT</label>
                      <input
                        suppressHydrationWarning
                        id="contact-subject"
                        type="text" name="subject" value={form.subject}
                        onChange={handleChange}
                        aria-label="Message subject"
                        className="w-full px-4 py-3 bg-transparent border-b-[2.5px] border-[var(--border-color)] font-mono text-base text-[var(--ink)] focus:outline-none focus:bg-white focus:border-[var(--red)] transition-colors rounded-none cursor-none"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="contact-message" className="font-mono text-[10px] uppercase tracking-widest text-[#555555] mb-2">MESSAGE *</label>
                      <textarea
                        suppressHydrationWarning
                        id="contact-message"
                        name="message" value={form.message}
                        onChange={handleChange} required rows={5}
                        placeholder=""
                        aria-label="Your message"
                        className="w-full px-4 py-3 bg-transparent border-[2.5px] border-[var(--border-color)] font-mono text-base text-[var(--ink)] placeholder:text-[#cccccc] focus:outline-none focus:bg-white focus:border-[var(--red)] transition-colors resize-none rounded-none cursor-none"
                      />
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                        * Required fields
                      </p>
                      <button
                        suppressHydrationWarning
                        type="submit"
                        className="group relative font-mono text-sm uppercase tracking-widest font-bold px-8 py-4 border-[2.5px] border-[var(--border-color)] bg-[var(--ink)] text-white hover:bg-[var(--red)] hover:border-[var(--red)] transition-all duration-300 cursor-none overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center gap-3">
                          OPEN EMAIL DRAFT
                          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                        </span>
                      </button>
                    </div>
                  </form>
                </motion.div>

            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
