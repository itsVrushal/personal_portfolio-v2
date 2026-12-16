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
          background: "#F1F0EC",
          color: "#1A1A1A",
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
              color: "#1E7A32",
              letterSpacing: "-0.04em",
            }}
          >
            {personalInfo.website}
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#555555",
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
              color: "#1E7A32",
            }}
          >
            {personalInfo.title}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              fontSize: 22,
              color: "#555555",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            <span>Multi-Agent Orchestration</span>
            <span>Hybrid RAG</span>
            <span>Semantic Caching</span>
            <span>Edge AI &amp; Computer Vision</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "48px",
            borderTop: "1px solid #1A1A1A",
            paddingTop: "28px",
            fontSize: 22,
            color: "#1A1A1A",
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
