import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildJsonLd, buildLlmsFullTxt, buildLlmsTxt } from "../lib/seo.ts";
import { experience, patents, projects, publications } from "../lib/data.ts";

describe("SEO, JSON-LD & AI Discovery Outputs", () => {
  it("builds valid JSON-LD graph containing Person, projects, publications, and patents", () => {
    const graph = buildJsonLd();
    assert.equal(graph["@context"], "https://schema.org");
    assert.ok(Array.isArray(graph["@graph"]) && graph["@graph"].length >= 4);

    const person = graph["@graph"].find(
      (node) => (node as { "@type"?: string })["@type"] === "Person"
    ) as { name: string; knowsAbout: string[]; worksFor: unknown[] } | undefined;

    assert.ok(person, "Person node must exist in JSON-LD");
    assert.equal(person.name, "Vrushal Patil");
    assert.ok(person.knowsAbout.length > 15);
    assert.equal(person.worksFor.length, experience.roles.length);

    const itemList = graph["@graph"].find(
      (node) => (node as { "@type"?: string })["@type"] === "ItemList"
    ) as { numberOfItems: number } | undefined;
    assert.ok(itemList, "Projects ItemList must exist in JSON-LD");
    assert.equal(itemList.numberOfItems, projects.length);
  });

  it("includes every project, role, publication, and patent in /llms-full.txt", () => {
    const llmsTxt = buildLlmsTxt();
    const llmsFull = buildLlmsFullTxt();

    assert.ok(llmsTxt.includes("Vrushal Patil"));
    assert.ok(llmsTxt.includes("/llms-full.txt"));

    for (const role of experience.roles) {
      assert.ok(llmsFull.includes(role.company), `Missing role company: ${role.company}`);
      for (const bullet of role.description) {
        assert.ok(llmsFull.includes(bullet), `Missing role bullet in llms-full.txt`);
      }
    }

    for (const proj of projects) {
      assert.ok(llmsFull.includes(proj.name), `Missing project: ${proj.name}`);
      for (const bullet of proj.description) {
        assert.ok(llmsFull.includes(bullet), `Missing project bullet for ${proj.name}`);
      }
    }

    for (const pub of publications) {
      assert.ok(llmsFull.includes(pub.title), `Missing publication: ${pub.title}`);
    }

    for (const pat of patents) {
      assert.ok(llmsFull.includes(pat.title), `Missing patent: ${pat.title}`);
    }
  });
});
