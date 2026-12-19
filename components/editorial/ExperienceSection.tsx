import { experience } from "@/lib/data";
import { AsciiDivider } from "./AsciiDivider";
import { FadeIn } from "./FadeIn";

export function ExperienceSection() {
  const roleCount = String(experience.roles.length).padStart(2, "0");

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 py-10 sm:py-14"
    >
      <AsciiDivider label="//02 EXPERIENCE" className="mb-8" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <FadeIn>
            <div className="flex items-baseline justify-between gap-4 lg:block">
              <h2
                id="experience-heading"
                className="font-sans text-2xl font-semibold tracking-tight text-[var(--ink)] text-balance sm:text-3xl"
              >
                Experience
              </h2>
              <span className="font-mono text-xs text-[var(--muted)] tabular-nums lg:mt-2 lg:inline-block">
                {`[ ${roleCount} ROLES ]`}
              </span>
            </div>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--ink)]/75 text-pretty">
              Systems engineering in Rust, ML evaluation pipelines, and
              production multi-agent AI infrastructure.
            </p>
          </FadeIn>
        </div>

        <ol className="space-y-4 lg:col-span-8">
          {experience.roles.map((exp, index) => {
            const code = String(index + 1).padStart(2, "0");
            const isCurrent = exp.period.toLowerCase().includes("present");

            return (
              <li key={`${exp.company}-${exp.role}`}>
                <FadeIn delayMs={index * 60}>
                  <article className="group border border-[var(--ink)]/20 bg-[var(--surface)] p-5 transition-colors duration-150 hover:border-[var(--ink)] sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
                          <span className="text-[var(--accent)]">{code}</span>{" "}
                          <span className="text-[var(--muted)]">{"//"}</span>{" "}
                          <span>{exp.company}</span>
                        </div>
                        <h3 className="mt-1 font-sans text-lg font-semibold tracking-tight text-[var(--ink)] sm:text-xl">
                          {exp.role}
                        </h3>
                      </div>

                      {exp.period && (
                        <span
                          className={`border px-2.5 py-1 font-mono text-[11px] leading-none tabular-nums ${
                            isCurrent
                              ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                              : "border-[var(--ink)]/25 text-[var(--muted)]"
                          }`}
                        >
                          {`[ ${exp.period} ]`}
                        </span>
                      )}
                    </div>

                    <ul className="mt-4 space-y-2.5 border-t border-[var(--ink)]/15 pt-4">
                      {exp.description.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[var(--ink)]/85 text-pretty sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 font-mono text-xs text-[var(--accent)]"
                          >
                            {"→"}
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
