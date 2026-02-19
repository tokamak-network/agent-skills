import type { Metadata } from "next";
import Header from "@/components/Header";
import CopyButton from "@/components/CopyButton";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contribute — Tokamak Skills",
  description: "Add your own skill to the Tokamak Network agent skills package.",
};

function CodeBlock({ code, filename }: { code: string; filename?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800">
      {filename && (
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-4 py-2">
          <span className="font-mono text-xs text-zinc-500">{filename}</span>
          <CopyButton text={code} />
        </div>
      )}
      <pre className="overflow-x-auto bg-[#1e1e2e] p-4">
        <code className="text-sm leading-relaxed text-zinc-300">{code}</code>
      </pre>
    </div>
  );
}

function RuleRow({
  rule,
  reason,
}: {
  rule: string;
  reason: string;
}) {
  return (
    <div className="flex gap-4 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tokamak-950 text-xs font-bold text-tokamak-400">
        !
      </div>
      <div>
        <p className="text-sm font-medium text-zinc-200">{rule}</p>
        <p className="mt-1 text-sm text-zinc-500">{reason}</p>
      </div>
    </div>
  );
}

export default function ContributePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-3xl px-6 pb-24 pt-16">
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-zinc-50">
          Add Your Skill
        </h1>
        <p className="mb-16 max-w-xl text-base leading-relaxed text-zinc-400">
          Tokamak 생태계의 어떤 레포든 스킬로 만들어 PR을 보내면, 모든 사용자가
          바로 사용할 수 있습니다.
        </p>

        {/* Step 1 */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-tokamak-950 font-mono text-sm font-bold text-tokamak-400">
              1
            </div>
            <h2 className="text-xl font-bold text-zinc-100">
              스킬 폴더 생성
            </h2>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-zinc-400">
            레포를 클론하고 <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">skills/</code> 아래에
            새 디렉토리를 만드세요. 이름은 반드시 <strong className="text-zinc-200">kebab-case</strong>여야 합니다.
          </p>

          <CodeBlock
            filename="terminal"
            code={`git clone https://github.com/tokamak-network/agent-skills.git
cd agent-skills

# 새 스킬 디렉토리 생성
mkdir -p skills/my-new-skill/references
mkdir -p skills/my-new-skill/scripts`}
          />

          <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/30 p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-zinc-300">최소 구조:</strong>{" "}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">SKILL.md</code> 하나만 있으면 유효한 스킬입니다.{" "}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">references/</code>와{" "}
              <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">scripts/</code>는 선택사항입니다.
            </p>
          </div>
        </section>

        {/* Step 2 */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-tokamak-950 font-mono text-sm font-bold text-tokamak-400">
              2
            </div>
            <h2 className="text-xl font-bold text-zinc-100">
              SKILL.md 작성
            </h2>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-zinc-400">
            YAML frontmatter에 <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">name</code>과{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">description</code>을 반드시 포함하세요.
            에이전트는 이 두 필드만 보고 스킬 활성화 여부를 결정합니다.
          </p>

          <CodeBlock
            filename="skills/my-new-skill/SKILL.md"
            code={`---
name: my-new-skill
description: >
  Activate when the user works with [구체적 트리거 상황].
  Keywords: [트리거 키워드1], [키워드2], [키워드3].
license: MIT
metadata:
  author: your-github-id
  version: "1.0.0"
---

# 스킬 제목

## 가장 흔한 실수

| 실수 | 해결 |
|------|------|
| ... | ... |

## 핵심 규칙

\`\`\`solidity
// WRONG
...

// CORRECT
...
\`\`\`

## 상세 참조

> 전체 API 문서: See [references/api-guide.md](references/api-guide.md)`}
          />
        </section>

        {/* Step 3 */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-tokamak-950 font-mono text-sm font-bold text-tokamak-400">
              3
            </div>
            <h2 className="text-xl font-bold text-zinc-100">
              References & Scripts 추가 (선택)
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-900/50 bg-amber-950/20 p-5">
              <div className="mb-3 flex items-center gap-2">
                <svg className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
                <h3 className="font-mono text-sm font-semibold text-amber-400">
                  references/
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-zinc-400">
                상세 ABI, 컨트랙트 주소 목록, 심화 가이드 등.
                에이전트가 필요할 때만 읽으므로 컨텍스트를 절약합니다.
              </p>
              <div className="mt-3 rounded bg-black/30 px-3 py-2 font-mono text-xs text-zinc-500">
                references/contract-addresses.md<br />
                references/api-guide.md<br />
                references/config.json
              </div>
            </div>

            <div className="rounded-xl border border-emerald-900/50 bg-emerald-950/20 p-5">
              <div className="mb-3 flex items-center gap-2">
                <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
                <h3 className="font-mono text-sm font-semibold text-emerald-400">
                  scripts/
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-zinc-400">
                온체인 쿼리, 환경 체크 스크립트.
                소스코드는 컨텍스트에 안 들어가고 <strong className="text-zinc-300">출력만</strong> 들어갑니다.
              </p>
              <div className="mt-3 rounded bg-black/30 px-3 py-2 font-mono text-xs text-zinc-500">
                scripts/query-data.sh<br />
                scripts/check-env.sh
              </div>
            </div>
          </div>
        </section>

        {/* Step 4 */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-tokamak-950 font-mono text-sm font-bold text-tokamak-400">
              4
            </div>
            <h2 className="text-xl font-bold text-zinc-100">
              PR 제출
            </h2>
          </div>

          <CodeBlock
            filename="terminal"
            code={`git checkout -b feat/add-my-new-skill
git add skills/my-new-skill/
git commit -m "feat: add my-new-skill"
git push origin feat/add-my-new-skill

# GitHub에서 Pull Request 생성`}
          />

          <div className="mt-4 rounded-lg border border-emerald-900/50 bg-emerald-950/20 p-4">
            <p className="text-sm text-zinc-400">
              <strong className="text-emerald-400">머지 후:</strong>{" "}
              사이트에 자동 반영되고, <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-300">npx skills add tokamak-network/agent-skills --all</code>로
              설치하는 모든 사용자가 바로 사용할 수 있습니다.
            </p>
          </div>
        </section>

        {/* Rules */}
        <section className="mb-16">
          <h2 className="mb-6 text-xl font-bold text-zinc-100">
            Rules
          </h2>
          <div className="flex flex-col gap-3">
            <RuleRow
              rule="디렉토리명 = name 필드 (kebab-case)"
              reason="CLI가 디렉토리명과 YAML name 필드를 매칭하여 스킬을 식별합니다."
            />
            <RuleRow
              rule="SKILL.md는 500줄 이하"
              reason="에이전트 컨텍스트 윈도우를 절약합니다. 상세 내용은 references/에 넣으세요."
            />
            <RuleRow
              rule="description에 트리거 키워드 포함"
              reason="에이전트는 description만 보고 활성화 여부를 판단합니다. 키워드가 없으면 스킬이 활성화되지 않습니다."
            />
            <RuleRow
              rule='version "1.0.0" = ready, "0.1.0" = coming soon'
              reason="사이트 카드의 상태 배지와 opacity에 반영됩니다."
            />
            <RuleRow
              rule="흔한 실수를 WRONG / CORRECT 패턴으로"
              reason="에이전트가 잘못된 코드를 생성하지 않도록 명시적으로 대비시켜야 합니다."
            />
          </div>
        </section>

        {/* File structure example */}
        <section>
          <h2 className="mb-6 text-xl font-bold text-zinc-100">
            Example: Complete Skill
          </h2>
          <div className="overflow-hidden rounded-xl border border-zinc-800">
            <div className="border-b border-zinc-800 bg-zinc-900/80 px-4 py-2">
              <span className="font-mono text-xs text-zinc-500">skills/drb-randomness/</span>
            </div>
            <div className="bg-[#1e1e2e] p-4 font-mono text-sm leading-relaxed">
              {[
                { icon: "📄", name: "SKILL.md", note: "필수 — 핵심 규칙 (~150줄)", color: "text-zinc-200" },
                { icon: "📁", name: "references/", note: "", color: "text-zinc-500" },
                { icon: "  📄", name: "contract-abi.json", note: "Tier 2 — 상세 ABI", color: "text-amber-400/70" },
                { icon: "  📄", name: "integration-guide.md", note: "Tier 2 — 통합 가이드", color: "text-amber-400/70" },
                { icon: "📁", name: "scripts/", note: "", color: "text-zinc-500" },
                { icon: "  📄", name: "query-randomness.sh", note: "Tier 3 — 출력만 컨텍스트", color: "text-emerald-400/70" },
              ].map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <span>{item.icon}</span>
                  <span className={item.color}>{item.name}</span>
                  {item.note && (
                    <span className="text-xs text-zinc-600">— {item.note}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
