import { skills } from "@/lib/data";
import { AsciiDivider } from "./AsciiDivider";
import { FadeIn } from "./FadeIn";

interface SkillRow {
  category: string;
  items: readonly string[];
}

const SKILL_ROWS: readonly SkillRow[] = [
  {
    category: "Agentic AI & RAG",
    items: skills.agentic_ai,
  },
  {
    category: "Systems & Backend",
    items: [
      ...skills.languages,
      ...skills.databases_vectors,
      ...skills.backend_networking.slice(0, 3),
    ],
  },
  {
    category: "ML & Vision",
    items: skills.ml_vision,
  },
  {
    category: "Web & Edge Infra",
    items: [
      ...skills.web_interfaces,
      ...skills.mlops_infra,
      ...skills.backend_networking.slice(3),
    ],
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 py-10 sm:py-14"
    >
      <AsciiDivider label="//05 SKILLS" className="mb-8" />

      <FadeIn>
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="skills-heading"
            className="font-sans text-2xl font-semibold tracking-tight text-[var(--ink)] text-balance sm:text-3xl"
          >
            Technical Stack
          </h2>
          <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
            [ 04 DOMAINS ]
          </span>
        </div>

        <ul className="divide-y divide-[var(--ink)]/20 border border-[var(--ink)]/20">
          {SKILL_ROWS.map((skill) => (
            <li
              key={skill.category}
              className="grid grid-cols-1 gap-3 p-4 transition-colors duration-150 hover:bg-[var(--ink)]/[0.03] md:grid-cols-[220px_minmax(0,1fr)] md:items-baseline md:gap-6 md:px-5 md:py-4"
            >
              <span className="font-mono text-sm font-medium text-[var(--ink)]">
                {skill.category}
              </span>
              <ul
                aria-label={`${skill.category} skills`}
                className="flex flex-wrap gap-1.5"
              >
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="border border-[var(--ink)]/20 bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--ink)]/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}
