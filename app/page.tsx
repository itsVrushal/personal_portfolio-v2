import { TopBanner } from "@/components/editorial/TopBanner";
import { Navbar } from "@/components/editorial/Navbar";
import { AboutSection } from "@/components/editorial/AboutSection";
import { CacheTelemetryPanel } from "@/components/editorial/CacheTelemetryPanel";
import { ExperienceSection } from "@/components/editorial/ExperienceSection";
import { WorkSection } from "@/components/editorial/WorkSection";
import { ProcessSection } from "@/components/editorial/ProcessSection";
import { SkillsSection } from "@/components/editorial/SkillsSection";
import { ContactSection } from "@/components/editorial/ContactSection";
import { AsciiDivider } from "@/components/editorial/AsciiDivider";
import { buildJsonLd } from "@/lib/seo";

export default function Home() {
  const jsonLd = buildJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <TopBanner />
      <Navbar />

      <main className="mx-auto min-h-dvh w-full max-w-[1380px] bg-[var(--bg)] px-4 font-sans text-[var(--ink)] sm:px-6 lg:px-10">
        <AboutSection />
        <CacheTelemetryPanel />
        <ExperienceSection />
        <WorkSection />
        <ProcessSection />
        <SkillsSection />
        <ContactSection />
        <AsciiDivider className="pb-8" />
      </main>
    </>
  );
}
