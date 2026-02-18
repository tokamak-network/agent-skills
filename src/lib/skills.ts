import fs from "fs";
import path from "path";
import matter from "gray-matter";

const SKILLS_DIR = path.join(process.cwd(), "skills");

export interface SkillMeta {
  slug: string;
  name: string;
  description: string;
  version: string;
  status: "ready" | "coming-soon";
  hasReferences: boolean;
  hasScripts: boolean;
  references: string[];
}

export interface SkillFull extends SkillMeta {
  content: string;
}

export function getAllSkills(): SkillMeta[] {
  const dirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  return dirs
    .map((slug) => {
      const skillPath = path.join(SKILLS_DIR, slug, "SKILL.md");
      if (!fs.existsSync(skillPath)) return null;

      const raw = fs.readFileSync(skillPath, "utf-8");
      const { data } = matter(raw);

      const refsDir = path.join(SKILLS_DIR, slug, "references");
      const scriptsDir = path.join(SKILLS_DIR, slug, "scripts");
      const hasReferences = fs.existsSync(refsDir);
      const hasScripts = fs.existsSync(scriptsDir);

      const references = hasReferences
        ? fs.readdirSync(refsDir).filter((f) => !f.startsWith("."))
        : [];

      const version = data.metadata?.version ?? "0.1.0";

      return {
        slug,
        name: data.name ?? slug,
        description: (data.description ?? "").trim(),
        version,
        status: version === "0.1.0" ? "coming-soon" : "ready",
        hasReferences,
        hasScripts,
        references,
      } satisfies SkillMeta;
    })
    .filter((s): s is SkillMeta => s !== null)
    .sort((a, b) => {
      if (a.status === "ready" && b.status !== "ready") return -1;
      if (a.status !== "ready" && b.status === "ready") return 1;
      return 0;
    });
}

export function getSkill(slug: string): SkillFull | null {
  const skillPath = path.join(SKILLS_DIR, slug, "SKILL.md");
  if (!fs.existsSync(skillPath)) return null;

  const raw = fs.readFileSync(skillPath, "utf-8");
  const { data, content } = matter(raw);

  const refsDir = path.join(SKILLS_DIR, slug, "references");
  const scriptsDir = path.join(SKILLS_DIR, slug, "scripts");
  const hasReferences = fs.existsSync(refsDir);
  const hasScripts = fs.existsSync(scriptsDir);

  const references = hasReferences
    ? fs.readdirSync(refsDir).filter((f) => !f.startsWith("."))
    : [];

  const version = data.metadata?.version ?? "0.1.0";

  return {
    slug,
    name: data.name ?? slug,
    description: (data.description ?? "").trim(),
    version,
    status: version === "0.1.0" ? "coming-soon" : "ready",
    hasReferences,
    hasScripts,
    references,
    content,
  };
}

export function getAllSlugs(): string[] {
  return getAllSkills().map((s) => s.slug);
}
