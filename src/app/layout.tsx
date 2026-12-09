import type { Metadata } from "next";
import { CustomCursor } from "@/components/animations/CustomCursor";
import "@/styles/globals.css";

const title = "Md. Zain Shaikh | Software & AI Application Developer";
const description = "Software development portfolio of Md. Zain Shaikh, a final-year Computer Engineering student and co-founder of UpKeep by Austrum in Nashik.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Md. Zain Shaikh", url: "https://github.com/zainsk12" }],
  openGraph: { type: "website", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=IBM+Plex+Mono:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap" />
      </head>
      <body className="font-mono bg-[var(--bg)] text-[var(--ink)] antialiased transition-colors duration-300">
        <div className="page-loader" />
        <div className="noise-overlay" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
