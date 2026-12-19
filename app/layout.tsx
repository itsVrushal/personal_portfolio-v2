import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personalInfo, education } from "@/lib/data";
import { SITE_URL, getAllSkills } from "@/lib/seo";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const metaTitle = `${personalInfo.name} | ${personalInfo.title}`;
const metaDescription = `${personalInfo.name} is an ${personalInfo.title} based in Pune, India (${education.degree}, CGPA ${education.cgpa}). Experience at LentraAI, AutonexAI360, and PTC Pune building a Rust BRE engine, multi-agent AI orchestration, Hybrid RAG, Redis semantic caching (801× speedup), edge AI, and computer vision systems. Published in Springer LNNS with a granted patent.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: metaTitle,
  description: metaDescription,
  keywords: [
    personalInfo.name,
    "itsVrushal",
    "AI & Systems Developer",
    "AI Engineer",
    "ML Developer",
    "Agentic AI",
    "Multi-Agent Orchestration",
    "LangChain",
    "Model Context Protocol",
    "MCP",
    "Hybrid RAG",
    "Semantic Caching",
    "Edge AI",
    "Computer Vision",
    "YOLOv8",
    "Rust Leptos WebAssembly",
    "Go HTMX",
    "Pune India",
    ...getAllSkills().slice(0, 20),
  ],
  authors: [{ name: personalInfo.name, url: SITE_URL }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
      "text/markdown": "/llms-full.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title: metaTitle,
    description: metaDescription,
    siteName: `${personalInfo.name} Portfolio`,
    locale: "en_US",
    firstName: "Vrushal",
    lastName: "Patil",
    username: "itsVrushal",
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDescription,
  },
  verification: {
    google: "6X3FEyhlcgVnaZNiE2apDWtadWFd6JJvV11rQzCkGbs",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{document.documentElement.classList.add('js');var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-[var(--bg)] text-[var(--ink)]`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--ink)] font-sans antialiased selection:bg-[var(--accent)]/20 selection:text-[var(--ink)]"
      >
        {children}
      </body>
    </html>
  );
}
