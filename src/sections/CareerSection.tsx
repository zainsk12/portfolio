import { Reveal } from "@/components/animations/Reveal";

const career = [
  { heading: "Experience", items: [
    "UpKeep by Austrum · Co-founder & Technical Lead",
    "InternBoot (via Employment Express) · Web Development Intern · Jan–Mar 2026",
    "V3 Data Solution, Nashik · Android App Development Intern · Jun–Jul 2023",
  ] },
  { heading: "Education", items: [
    "MET BKC Institute of Engineering (SPPU) · B.E. Computer Engineering · Expected 2027 · Third-year CGPA 8.00",
    "Guru Gobind Singh Polytechnic (MSBTE) · Diploma in Computer Engineering · 2024 · 84.29%",
    "Guru Gobind Singh Public School (MSBSHSE) · SSC · 2021 · 91.80%",
  ] },
  { heading: "Research", items: [
    "Co-authored a peer-reviewed review paper on Bayesian-optimized ensemble learning and explainable AI for employee attrition prediction (2025).",
    "Published a paper on CoBus, a web and Android college bus management system, in IJMRSETM, Vol. 11, Issue 4 (2024).",
  ] },
  { heading: "Certifications & Events", items: [
    "AWS Educate · Eight training badges in cloud and AI fundamentals",
    "Udemy · Foundations of AI · Microsoft Learn · Get Started with AI",
    "ViCoDathon 2026 · CodeZen India 2026 (Team NexForge)",
  ] },
];

export default function CareerSection() {
  return (
    <section aria-label="Career background" className="border-b-[2.5px] border-[var(--border-color)] py-16 bg-[var(--bg)]">
      <div className="container-max px-6 md:px-10 grid gap-6 md:grid-cols-2">
        {career.map(({ heading, items }) => (
          <Reveal key={heading} className="border-[2.5px] border-[var(--border-color)] p-6 brutal-shadow">
            <h2 className="font-heading text-3xl uppercase mb-4">{heading}</h2>
            <ul className="space-y-3 text-sm leading-relaxed">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
