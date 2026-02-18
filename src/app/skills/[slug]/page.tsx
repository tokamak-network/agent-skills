import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import { getAllSlugs, getSkill } from "@/lib/skills";
import Header from "@/components/Header";
import CopyButton from "@/components/CopyButton";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) return { title: "Skill Not Found" };
  return {
    title: `${skill.name} — Tokamak Skills`,
    description: skill.description,
  };
}

export default async function SkillPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) notFound();

  const installCmd = `npx skills add tokamak-network/agent-skills --skill ${skill.name} -a claude-code`;

  return (
    <div className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-4xl px-6 pb-24 pt-12">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
          <Link
            href="/"
            className="transition-colors hover:text-zinc-300"
          >
            Skills
          </Link>
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
          <span className="text-zinc-300">{skill.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <h1 className="font-mono text-2xl font-bold text-zinc-50">
              {skill.name}
            </h1>
            <span className="rounded-full bg-emerald-950 px-2.5 py-0.5 text-xs text-emerald-400">
              v{skill.version}
            </span>
          </div>
          <p className="mb-6 max-w-2xl text-sm leading-relaxed text-zinc-400">
            {skill.description}
          </p>

          {/* Install command */}
          <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-4 py-3">
            <span className="select-none text-zinc-600">$</span>
            <code className="flex-1 overflow-x-auto font-mono text-sm text-zinc-300">
              {installCmd}
            </code>
            <CopyButton text={installCmd} />
          </div>
        </div>

        {/* Metadata bar */}
        <div className="mb-10 flex flex-wrap gap-4 text-sm text-zinc-500">
          {skill.hasReferences && (
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
              {skill.references.length} reference file{skill.references.length !== 1 ? "s" : ""}:
              {skill.references.map((ref, i) => (
                <code key={ref} className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-400">
                  {ref}
                </code>
              ))}
            </span>
          )}
          {skill.hasScripts && (
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
              Has scripts
            </span>
          )}
        </div>

        {/* Divider */}
        <hr className="mb-10 border-zinc-800" />

        {/* Content */}
        <article className="prose prose-invert prose-skill max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight, rehypeRaw]}
          >
            {skill.content}
          </ReactMarkdown>
        </article>
      </div>

      <Footer />
    </div>
  );
}
