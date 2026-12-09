import type { Project } from "@/types";

export const GITHUB_USERNAME = "zainsk12";

export const CONTACT_EMAIL = "shaikzain242@gmail.com";

export const SOCIAL_LINKS = {
  github: "https://github.com/zainsk12",
  linkedin: "https://www.linkedin.com/in/zain-shaikh-30j/",
  linkedinPosts: "https://www.linkedin.com/in/zain-shaikh-30j/recent-activity/all/",
  email: `mailto:${CONTACT_EMAIL}`,
};

export const STATIC_PROJECTS: Project[] = [
  {
    id: "upkeep", clientWork: true, title: "UpKeep by Austrum",
    description: "Co-founded a home-maintenance services platform for Nashik and contributed to its development, deployment, and technical operations.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/upkeep", liveUrl: "https://upkeep.austrum.co.in",
    techStack: ["Home services", "Startup"], category: "FullStack", featured: true, order: 1,
  },
  {
    id: "intervuex", title: "IntervueX",
    description: "Built an adaptive technical interview platform in about 24 hours at ViCoDathon 2026. It generates follow-up questions, evaluates responses, and presents structured feedback.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/IntervueX", liveUrl: "https://intervue-x-ten.vercel.app/",
    techStack: ["React", "TypeScript", "Node.js", "LLM integration"], category: "FullStack", featured: true, order: 2,
  },
  {
    id: "studyflow", title: "StudyFlow AI",
    description: "An AI study planner that builds personalized schedules around learning goals and available time, with recommendations and progress tracking.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/StudyFlow-AI",
    techStack: ["React", "Node.js", "Groq API"], category: "FullStack", featured: true, order: 3,
  },
  {
    id: "taskflow", title: "TaskFlow",
    description: "Independently built and deployed a task management app with workflow tracking and productivity insights.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/TaskFlow", liveUrl: "https://task-flow-weld-nu.vercel.app/",
    techStack: ["Java", "Task management"], category: "FullStack", featured: false, order: 4,
  },
  {
    id: "biteup", title: "BiteUp",
    description: "Built a food ordering application during my web development internship, with authentication, a shopping cart, and an ordering flow.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/BiteUp",
    techStack: ["MongoDB", "Express", "React", "Node.js"], category: "FullStack", featured: false, order: 5,
  },
  {
    id: "leopard", clientWork: true, title: "Leopard Cafe Menu",
    description: "Built and delivered a QR-based digital menu that customers can open on their phones.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/leopard-cafe-menu",
    techStack: ["QR menu", "Client project"], category: "Frontend", featured: false, order: 6,
  },
  {
    id: "elements", clientWork: true, title: "ElementStudio Catalogue",
    description: "Built and delivered a QR-based digital catalogue used by a local hair studio.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/ElementStudio-Catalogue", techStack: ["QR catalogue", "Client project"], category: "Frontend", featured: false, order: 7,
  },
  {
    id: "briefly", title: "Briefly AI",
    description: "An individual college project that generates abstractive summaries from text.",
    imageUrl: "", githubUrl: "https://github.com/zainsk12/briefly", techStack: ["Natural language processing", "Text summarization"], category: "Other", featured: false, order: 8,
  },
];

export const STATIC_SKILLS = [
  { name: "C++", category: "Programming", level: "Strong" },
  { name: "Java", category: "Programming", level: "Working knowledge" },
  { name: "JavaScript", category: "Programming", level: "Working knowledge" },
  { name: "Python / PHP", category: "Programming", level: "Beginner" },
  { name: "React.js", category: "Frontend", level: "Project work" },
  { name: "HTML / CSS", category: "Frontend", level: "Internship" },
  { name: "Tailwind CSS", category: "Frontend", level: "Internship" },
  { name: "Node.js / Express", category: "Backend", level: "Beginner" },
  { name: "REST APIs / Postman", category: "Backend", level: "Internship" },
  { name: "MongoDB / MySQL", category: "Databases", level: "SQL / NoSQL" },
  { name: "DSA / OOP / DBMS", category: "Core CS", level: "Coursework" },
  { name: "Git / GitHub", category: "Tools", level: "Project work" },
  { name: "Vercel / Render / Railway", category: "Deployment", level: "Project tools" },
  { name: "Android Studio", category: "Mobile", level: "Internship" },
];
