import {
  personalInfo,
  education,
  experience,
  projects,
  publications,
  patents,
  skills,
  achievements,
} from "./data.ts";

export const SITE_URL = `https://${personalInfo.website}`;

/**
 * Deduplicated flat list of core technical skills for Schema.org Person.knowsAbout
 * and AI agent discovery.
 */
export function getAllSkills(): string[] {
  const clusters = [
    skills.languages,
    skills.agentic_ai,
    skills.ml_vision,
    skills.mlops_infra,
    skills.databases_vectors,
    skills.backend_networking,
    skills.web_interfaces,
  ];
  return Array.from(new Set(clusters.flat()));
}

/**
 * Generates a comprehensive Schema.org @graph JSON-LD payload from portfolio data
 * so search engines and AI agents can deterministically extract entities, roles,
 * credentials, projects, publications, and patents.
 */
export function buildJsonLd() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profileId = `${SITE_URL}/#profile`;
  const allSkills = getAllSkills();

  const projectItems = projects.map((project, index) => {
    const itemUrl = project.link ?? project.github ?? project.colab ?? `${SITE_URL}/#projects`;
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": project.github ? "SoftwareSourceCode" : "CreativeWork",
        name: project.name,
        description: project.description.join(" "),
        keywords: project.tech.join(", "),
        programmingLanguage: project.tech,
        url: itemUrl,
        ...(project.github ? { codeRepository: project.github } : {}),
        creator: { "@id": personId },
      },
    };
  });

  const publicationNodes = publications.map((pub, idx) => ({
    "@type": "ScholarlyArticle",
    "@id": `${SITE_URL}/#publication-${idx + 1}`,
    headline: pub.title,
    name: pub.title,
    description: pub.description,
    url: pub.link,
    isPartOf: {
      "@type": "PublicationIssue",
      name: pub.venue,
    },
    author: { "@id": personId },
  }));

  const patentNodes = patents.map((pat, idx) => ({
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/#patent-${idx + 1}`,
    name: pat.title,
    description: `${pat.status}. ${pat.description}`,
    url: pat.link,
    additionalType: "https://schema.org/Patent",
    creator: { "@id": personId },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: `${personalInfo.name} | ${personalInfo.title}`,
        description: `Portfolio of ${personalInfo.name}, ${personalInfo.title} based in Pune, India.`,
        inLanguage: "en",
        author: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url: SITE_URL,
        name: `${personalInfo.name} — ${personalInfo.title}`,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: personalInfo.name,
        alternateName: ["itsVrushal", "Vrushal"],
        jobTitle: personalInfo.title,
        description:
          "AI & Systems Developer building multi-agent orchestration systems, Hybrid RAG pipelines, semantic caching layers, and edge computer vision models. Published in Springer (ICRAAI), co-inventor on granted South Africa Patent No. 2025/09833, and open-source contributor to OSWorld.",
        url: SITE_URL,
        email: `mailto:${personalInfo.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        sameAs: [
          `https://${personalInfo.github}`,
          `https://${personalInfo.linkedin}`,
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.institution,
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: `${education.degree} (CGPA ${education.cgpa})`,
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: education.institution,
          },
        },
        worksFor: experience.roles.map((role) => ({
          "@type": "Organization",
          name: role.company,
        })),
        hasOccupation: experience.roles.map((role) => ({
          "@type": "Occupation",
          name: role.role,
          description: `${role.company} (${role.period}): ${role.description.join(" ")}`,
        })),
        knowsAbout: allSkills,
        award: achievements,
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects-list`,
        name: "Engineering & AI Projects",
        numberOfItems: projects.length,
        itemListElement: projectItems,
      },
      ...publicationNodes,
      ...patentNodes,
    ],
  };
}

/**
 * Concise Markdown summary following the /llms.txt specification.
 */
export function buildLlmsTxt(): string {
  const topProjects = projects.slice(0, 8);
  return `# ${personalInfo.name} — ${personalInfo.title}

> ${personalInfo.tagline} AI & Systems Developer (${education.degree}, ${education.institution}, CGPA ${education.cgpa}) specializing in multi-agent orchestration, Hybrid RAG, semantic caching, LLM evaluation, Edge AI, and computer vision.

- Website: ${SITE_URL}
- Full AI Dossier: ${SITE_URL}/llms-full.txt
- Email: ${personalInfo.email}
- Location: ${personalInfo.location}
- GitHub: https://${personalInfo.github}
- LinkedIn: https://${personalInfo.linkedin}

## Core Credentials & Metrics
- **Education:** ${education.degree} at ${education.institution} (${education.period}) — **CGPA: ${education.cgpa}**
- **Experience:** ${experience.years}+ years across Systems & BRE Engineering in Rust (LentraAI), ML Evaluation (AutonexAI360), and AI Engineering (PTC Pune)
- **Engineering Focus:** Redis-backed semantic caching, hybrid RAG retrieval, MCP servers, edge video streaming, and Rust/Go/Python systems
- **Research & IP:** Peer-reviewed Springer publication (UNFAZEDROADS, ICRAAI 2023) & 1 granted patent (South Africa No. 2025/09833)
- **Open Source:** Merged PRs [#681](https://github.com/xlang-ai/OSWorld/pull/681), [#714](https://github.com/xlang-ai/OSWorld/pull/714), and [#726](https://github.com/xlang-ai/OSWorld/pull/726) in xlang-ai/OSWorld; merged PR [#705](https://github.com/supabase/wrappers/pull/705) (plus open PR [#708](https://github.com/supabase/wrappers/pull/708) and issues #706–#707) in supabase/wrappers

## Experience
${experience.roles
  .map((r) => `- **${r.role}** at **${r.company}** (${r.period}): ${r.description[0]}`)
  .join("\n")}

## Selected Projects
${topProjects
  .map((p) => {
    const url = p.link ?? p.github ?? p.colab ?? `${SITE_URL}/#projects`;
    return `- [${p.name}](${url}) (${p.category} · ${p.tech.join(", ")}): ${p.description[0]}`;
  })
  .join("\n")}

## Machine-Readable Endpoints
- [Full Portfolio Markdown (${projects.length} projects, complete experience & skills)](${SITE_URL}/llms-full.txt)
- [XML Sitemap](${SITE_URL}/sitemap.xml)
- [Robots Policy](${SITE_URL}/robots.txt)
`;
}

/**
 * Complete Markdown dossier following /llms-full.txt conventions.
 */
export function buildLlmsFullTxt(): string {
  const experienceBlock = experience.roles
    .map(
      (r) =>
        `### ${r.role} — ${r.company} (${r.period})\n` +
        r.description.map((d) => `- ${d}`).join("\n")
    )
    .join("\n\n");

  const projectsBlock = projects
    .map((p, idx) => {
      const links = [
        p.link ? `Live/PR: ${p.link}` : null,
        p.github ? `GitHub: ${p.github}` : null,
        p.colab ? `Colab: ${p.colab}` : null,
      ]
        .filter(Boolean)
        .join(" | ");
      return (
        `### ${idx + 1}. ${p.name}\n` +
        `- **Category:** ${p.category}\n` +
        `- **Organization / Context:** ${p.organization}\n` +
        `- **Tech Stack:** ${p.tech.join(", ")}\n` +
        (links ? `- **Links:** ${links}\n` : "") +
        p.description.map((d) => `- ${d}`).join("\n")
      );
    })
    .join("\n\n");

  const publicationsBlock = publications
    .map(
      (pub) =>
        `- **${pub.title}** (${pub.role}, ${pub.venue}): ${pub.description} ([Paper](${pub.link}))`
    )
    .join("\n");

  const patentsBlock = patents
    .map(
      (pat) =>
        `- **${pat.title}** (${pat.role}, ${pat.status}): ${pat.description} ([Document](${pat.link}))`
    )
    .join("\n");

  const skillsBlock = [
    `- **Languages:** ${skills.languages.join(", ")}`,
    `- **Agentic AI:** ${skills.agentic_ai.join(", ")}`,
    `- **Machine Learning & Vision:** ${skills.ml_vision.join(", ")}`,
    `- **MLOps & Infrastructure:** ${skills.mlops_infra.join(", ")}`,
    `- **Databases & Vector Stores:** ${skills.databases_vectors.join(", ")}`,
    `- **Backend & Networking:** ${skills.backend_networking.join(", ")}`,
    `- **Web & Interfaces:** ${skills.web_interfaces.join(", ")}`,
  ].join("\n");

  return `# ${personalInfo.name} — Complete Portfolio Dossier

- **Role:** ${personalInfo.title}
- **Tagline:** ${personalInfo.tagline}
- **Location:** ${personalInfo.location}
- **Email:** ${personalInfo.email}
- **Website:** ${SITE_URL}
- **GitHub:** https://${personalInfo.github}
- **LinkedIn:** https://${personalInfo.linkedin}

## Education
- **Institution:** ${education.institution}
- **Degree:** ${education.degree}
- **Period:** ${education.period}
- **Cumulative GPA:** ${education.cgpa}

## Professional Experience (${experience.years}+ Years)

${experienceBlock}

## Projects (${projects.length})

${projectsBlock}

## Publications

${publicationsBlock}

## Patents

${patentsBlock}

## Milestones & Achievements
${achievements.map((a) => `- ${a}`).join("\n")}

## Technical Skills

${skillsBlock}
`;
}
