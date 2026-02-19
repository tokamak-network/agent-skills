import { getAllSkills } from "@/lib/skills";
import Header from "@/components/Header";
import SkillCard from "@/components/SkillCard";
import CopyButton from "@/components/CopyButton";
import Footer from "@/components/Footer";

const INSTALL_CMD =
  "npx skills add tokamak-network/agent-skills --all -a claude-code";

export default function Home() {
  const skills = getAllSkills();
  const readyCount = skills.filter((s) => s.status === "ready").length;

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-tokamak-600/5 blur-3xl" />
        </div>
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-400">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {readyCount} skills ready
          </div>
          <h1 className="mb-5 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            Tokamak Knowledge
            <br />
            <span className="text-tokamak-400">for AI Agents</span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-zinc-400">
            One install gives your AI agent everything it needs to work with
            TON staking, Thanos L2, smart contracts, and the Tokamak ecosystem.
          </p>

          {/* Install command */}
          <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-5 py-3.5">
            <span className="select-none text-zinc-600">$</span>
            <code className="flex-1 overflow-x-auto text-left font-mono text-sm text-zinc-300">
              {INSTALL_CMD}
            </code>
            <CopyButton text={INSTALL_CMD} />
          </div>

          <p className="mt-4 text-sm text-zinc-500">
            Works with Claude Code, Cursor, Copilot, and{" "}
            <a
              href="https://github.com/vercel-labs/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 underline decoration-zinc-700 transition-colors hover:text-zinc-300"
            >
              27+ other agents
            </a>
          </p>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-zinc-100">
            Skills
          </h2>
          <p className="mb-8 text-sm text-zinc-500">
            Each skill is a self-contained module of domain knowledge
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard key={skill.slug} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-zinc-800/50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-3 text-2xl font-bold tracking-tight text-zinc-100">
            How It Works
          </h2>
          <p className="mb-12 max-w-lg text-sm text-zinc-500">
            3-tier context loading for maximum efficiency. Your agent only loads
            what it needs.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                tier: "Tier 1",
                title: "SKILL.md",
                desc: "Core rules, common mistakes, and quick reference. Always loaded on skill activation.",
                detail: "~200 lines",
                color: "text-tokamak-400 border-tokamak-800 bg-tokamak-950/50",
              },
              {
                tier: "Tier 2",
                title: "references/",
                desc: "Detailed ABI, full contract addresses, and deep guides. Loaded only when the agent needs specifics.",
                detail: "On demand",
                color: "text-amber-400 border-amber-900 bg-amber-950/30",
              },
              {
                tier: "Tier 3",
                title: "scripts/",
                desc: "On-chain queries and environment checks. Source code is never loaded — only script output enters context.",
                detail: "0 lines loaded",
                color: "text-emerald-400 border-emerald-900 bg-emerald-950/30",
              },
            ].map((tier) => (
              <div
                key={tier.tier}
                className={`rounded-xl border p-6 ${tier.color}`}
              >
                <div className="mb-1 text-xs font-medium uppercase tracking-wider opacity-70">
                  {tier.tier}
                </div>
                <h3 className="mb-3 font-mono text-lg font-semibold">
                  {tier.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-zinc-400">
                  {tier.desc}
                </p>
                <div className="inline-flex rounded-md bg-black/30 px-2.5 py-1 text-xs">
                  {tier.detail}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-900/40 px-5 py-3 text-sm text-zinc-400">
            <strong className="text-zinc-300">Result:</strong> ~75% less context
            consumption compared to loading a single large file.
          </div>
        </div>
      </section>

      {/* Base layer */}
      <section className="border-t border-zinc-800/50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-10">
            <h2 className="mb-3 text-xl font-bold text-zinc-100">
              Pair with ethskills
            </h2>
            <p className="mb-6 max-w-lg text-sm leading-relaxed text-zinc-400">
              Tokamak skills focus on Tokamak-specific domain knowledge. For
              general Ethereum fundamentals (Solidity patterns, EVM internals,
              Foundry/Hardhat), install{" "}
              <a
                href="https://github.com/austintgriffith/ethereum-wingman"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tokamak-400 hover:underline"
              >
                ethereum-wingman
              </a>{" "}
              as a complementary base layer.
            </p>
            <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-black/40 px-4 py-3">
              <span className="select-none text-zinc-600">$</span>
              <code className="flex-1 overflow-x-auto font-mono text-sm text-zinc-300">
                npx skills add austintgriffith/ethereum-wingman -a claude-code
              </code>
              <CopyButton text="npx skills add austintgriffith/ethereum-wingman -a claude-code" />
            </div>
          </div>
        </div>
      </section>

      {/* Contributing */}
      <section className="border-t border-zinc-800/50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-3 text-2xl font-bold tracking-tight text-zinc-100">
            Contributing
          </h2>
          <p className="mb-10 max-w-lg text-sm text-zinc-500">
            Add your skill to the package via Pull Request.{" "}
            <a href="/contribute" className="text-tokamak-400 hover:underline">
              Full guide &rarr;
            </a>
          </p>
          <div className="grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-4">
            {[
              {
                step: "1",
                title: "Fork & Clone",
                desc: "Fork the repo and create a new skill directory in skills/",
              },
              {
                step: "2",
                title: "Write SKILL.md",
                desc: "Add YAML frontmatter (name, description) and instructions under 500 lines",
              },
              {
                step: "3",
                title: "Add References",
                desc: "Put detailed docs in references/ and query scripts in scripts/",
              },
              {
                step: "4",
                title: "Open PR",
                desc: "Submit a Pull Request for review. Merged skills are available to all users",
              },
            ].map((item) => (
              <div key={item.step} className="bg-zinc-900/80 p-6">
                <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-tokamak-950 text-xs font-bold text-tokamak-400">
                  {item.step}
                </div>
                <h3 className="mb-2 text-sm font-semibold text-zinc-200">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
