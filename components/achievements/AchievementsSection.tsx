"use client";

import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";
import ParallaxCard from "../ui/ParallaxCard";
import { achievements, publications, patents } from "@/lib/data";
import { use3DScroll } from "@/lib/use3DScroll";
import { useTimeOfDay } from "@/lib/useTimeOfDay";

function MilestoneIcon({ index }: { index: number }) {
  switch (index % 4) {
    case 0:
      // Hackathon Runner-up / Distinction
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 1:
      // Springer Publication / Academic Paper
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M8 7h8" />
          <path d="M8 11h8" />
          <path d="M8 15h5" />
        </svg>
      );
    case 2:
      // Patent / Innovation / Shield
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 3:
    default:
      // Leadership / Mentorship
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
  }
}

export default function AchievementsSection() {
  const { ref, rotateX, translateY, opacity, scale } = use3DScroll({ initialRotateX: 9, initialY: 50 });
  const { isNight } = useTimeOfDay();

  return (
    <motion.section
      id="recognition"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 relative"
      style={{ rotateX, y: translateY, opacity, scale }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className={`font-syne text-4xl md:text-[3.25rem] leading-[1.05] font-bold transition-colors duration-500 ${
            isNight ? "text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]" : "text-text-hi"
          }`}>
            Milestones.
          </h2>
        </div>

        <div className="flex overflow-x-auto hide-scrollbar md:grid md:grid-cols-3 gap-6 pb-8 md:pb-0 snap-x snap-mandatory">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ rotateY: 8, scale: 0.95 }}
              whileInView={{ rotateY: 0, scale: 1 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="min-w-[85vw] md:min-w-0 snap-center h-full flex flex-col"
            >
              <ParallaxCard
                index={index}
                gridCols={3}
                className="h-full flex flex-col"
              >
                <GlassCard className="p-6 md:p-7 h-full flex items-center gap-5 group overflow-hidden relative">
                  <div className="w-11 h-11 rounded-xl bg-accent-dim border border-accent/20 flex items-center justify-center text-accent flex-shrink-0 shadow-sm group-hover:scale-105 group-hover:border-accent/40 transition-[transform,border-color] duration-300" aria-hidden="true">
                    <MilestoneIcon index={index} />
                  </div>
                  <div className="flex-grow">
                    <p className="text-text-hi font-medium leading-relaxed text-sm md:text-base">
                      {item}
                    </p>
                  </div>
                </GlassCard>
              </ParallaxCard>
            </motion.div>
          ))}
        </div>

        {/* Publications & Patents — explicit structured records for crawlers and visitors */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {publications.map((pub) => (
            <ParallaxCard key={pub.title} offset={20} className="h-full flex flex-col">
              <GlassCard className="p-6 md:p-7 h-full flex flex-col justify-between gap-3">
                <div>
                  <div className="font-sans text-xs font-bold text-accent mb-2">
                    Publication · {pub.role}
                  </div>
                  <h3 className="font-syne text-lg font-bold text-text-hi mb-1.5">
                    {pub.title}
                  </h3>
                  <p className="font-sans text-xs text-text-lo mb-3">{pub.venue}</p>
                </div>
                <p className="text-text-lo text-sm leading-relaxed">{pub.description}</p>
              </GlassCard>
            </ParallaxCard>
          ))}

          {patents.map((pat) => (
            <ParallaxCard key={pat.title} offset={20} className="h-full flex flex-col">
              <GlassCard className="p-6 md:p-7 h-full flex flex-col justify-between gap-3">
                <div>
                  <div className="font-sans text-xs font-bold text-accent mb-2">
                    Patent · {pat.role}
                  </div>
                  <h3 className="font-syne text-lg font-bold text-text-hi mb-1.5">
                    {pat.title}
                  </h3>
                  <p className="font-sans text-xs text-text-lo mb-3">{pat.status}</p>
                </div>
                <p className="text-text-lo text-sm leading-relaxed">{pat.description}</p>
              </GlassCard>
            </ParallaxCard>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
