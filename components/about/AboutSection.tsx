"use client";

import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";
import ParallaxCard from "../ui/ParallaxCard";
import { education, projects, experience } from "@/lib/data";
import { use3DScroll } from "@/lib/use3DScroll";
import { useTimeOfDay } from "@/lib/useTimeOfDay";

function StatValue({ value }: { value: string | number }) {
  // Always render the authoritative value in SSR HTML and initial DOM so crawlers never read 0.
  return (
    <motion.span
      className="inline-block"
      initial={{ y: 8 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {value}
    </motion.span>
  );
}

export default function AboutSection() {
  const { ref, rotateX, translateY, opacity, scale } = use3DScroll({ initialRotateX: 8, initialY: 50 });
  const { isNight } = useTimeOfDay();

  return (
    <motion.section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="pt-28 pb-36 relative"
      style={{ rotateX, y: translateY, opacity, scale }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left — Stats */}
        <ParallaxCard offset={28} className="h-full">
          <GlassCard className="p-8 min-h-[320px] flex flex-col justify-center">
            <div className="mb-10">
              <div className="font-syne text-6xl lg:text-8xl font-bold text-text-hi">
                <StatValue value={education.cgpa} />
              </div>
              <div className="font-sans text-sm text-accent mt-2">
                Cumulative GPA
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="font-syne text-4xl lg:text-5xl font-bold text-text-hi">
                  <StatValue value={experience.years} />+
                </div>
                <div className="font-sans text-xs text-text-lo mt-2">
                  Years of Total Experience
                </div>
              </div>
              <div>
                <div className="font-syne text-4xl lg:text-5xl font-bold text-text-hi">
                  <StatValue value={projects.length} />+
                </div>
                <div className="font-sans text-xs text-text-lo mt-2">
                  Major Projects
                </div>
              </div>
            </div>
          </GlassCard>
        </ParallaxCard>

        {/* Right — Bio */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className={`font-syne text-4xl md:text-[3.25rem] leading-[1.05] font-bold mb-6 transition-colors duration-500 ${
              isNight ? "text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]" : "text-text-hi"
            }`}>
              Building systems that think.
            </h2>
            <p className={`text-base leading-relaxed mb-8 max-w-[65ch] transition-colors duration-500 ${
              isNight ? "text-slate-200 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]" : "text-text-lo"
            }`}>
              AI &amp; Systems Developer building intelligent systems that bridge complex
              backend infrastructure and scalable machine learning. Currently completing a
              B.Tech in Artificial Intelligence and Data Science at {education.institution}.
            </p>
          </div>

          <ParallaxCard offset={28} className="w-full">
            <GlassCard className="p-6">
              <div className="font-sans text-xs text-accent mb-2">
                Education
              </div>
              <h3 className="font-syne text-lg font-bold text-text-hi mb-1">
                {education.institution}
              </h3>
              <p className="text-text-lo text-sm mb-4">{education.degree}</p>
              <div className="flex items-center justify-between font-sans text-sm">
                <span className="text-text-lo">{education.period}</span>
              </div>
            </GlassCard>
          </ParallaxCard>
        </div>

      </div>
    </motion.section>
  );
}
