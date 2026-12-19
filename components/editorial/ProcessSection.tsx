import { AsciiDivider } from "./AsciiDivider";
import { FadeIn } from "./FadeIn";
import { SemanticRouterViz } from "./SemanticRouterViz";

interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    id: "S1",
    title: "Benchmark first",
    description:
      "Profile the bottleneck and define baseline metrics (latency, accuracy, token cost) before optimizing.",
  },
  {
    id: "S2",
    title: "Design the data flow",
    description:
      "Map schemas, caching layers, and failure modes on paper before writing production code.",
  },
  {
    id: "S3",
    title: "Pick the sharpest tool",
    description:
      "Use Python/PyTorch for ML, Go + HTMX for lean servers, or Rust/WASM when zero runtime overhead matters.",
  },
  {
    id: "S4",
    title: "Verify invariants",
    description:
      "Write deterministic unit and regression tests (eval suites, boundary checks) so changes cannot silently regress.",
  },
  {
    id: "S5",
    title: "Ship lean",
    description:
      "Keep dependencies minimal, containerize cleanly, and deploy fast static or edge builds.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-16 py-10 sm:py-14"
    >
      <AsciiDivider label="//04 PROCESS" className="mb-8" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <FadeIn>
            <div className="flex items-baseline justify-between gap-4 lg:block">
              <h2
                id="process-heading"
                className="font-sans text-2xl font-semibold tracking-tight text-[var(--ink)] text-balance sm:text-3xl"
              >
                Engineering Process
              </h2>
              <span className="font-mono text-xs text-[var(--muted)] tabular-nums lg:mt-2 lg:inline-block">
                [ 05 STEPS ]
              </span>
            </div>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--ink)]/75 text-pretty">
              Five deterministic steps from baseline profiling to lean
              production deployment.
            </p>
            <div className="mt-6">
              <SemanticRouterViz />
            </div>
          </FadeIn>
        </div>

        <ol className="space-y-4 lg:col-span-8">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.id}>
              <FadeIn delayMs={index * 60}>
                <div className="group border border-[var(--ink)]/20 bg-[var(--surface)] p-5 transition-colors duration-150 hover:border-[var(--ink)]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
                      <span className="text-[var(--accent)]">{step.id}</span>{" "}
                      <span className="text-[var(--muted)]">{"//"}</span>{" "}
                      <span>{step.title}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--muted)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                      [ STEP 0{index + 1} ]
                    </span>
                  </div>
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-[var(--ink)]/85 text-pretty sm:text-base">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
