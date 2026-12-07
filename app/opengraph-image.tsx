import { ImageResponse } from "next/og";
import { personalInfo, education, experience, projects } from "@/lib/data";

export const alt = `${personalInfo.name} — ${personalInfo.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #f7f4ed 0%, #efe6d5 100%)",
          color: "#1c1917",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: "#a84308",
              letterSpacing: "-0.04em",
            }}
          >
            {personalInfo.website}
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#665f57",
            }}
          >
            {personalInfo.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {personalInfo.name}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: "#a84308",
            }}
          >
            {personalInfo.title}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#4a443e",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Multi-Agent Orchestration · Hybrid RAG · Semantic Caching · Edge AI &amp; Computer Vision
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "48px",
            borderTop: "2px solid rgba(165, 135, 105, 0.25)",
            paddingTop: "28px",
            fontSize: 22,
            color: "#1c1917",
          }}
        >
          <span>CGPA {education.cgpa}</span>
          <span>{experience.years}+ Years Experience</span>
          <span>{projects.length}+ Major Projects</span>
          <span>Springer &amp; Granted Patent</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
