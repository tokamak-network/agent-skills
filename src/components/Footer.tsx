export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 py-12">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-sm text-zinc-500">
            Built by{" "}
            <a
              href="https://tokamak.network"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition-colors hover:text-zinc-200"
            >
              Tokamak Network
            </a>
          </div>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a
              href="https://github.com/tokamak-network/agent-skills"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-300"
            >
              GitHub
            </a>
            <a
              href="https://docs.tokamak.network"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-300"
            >
              Docs
            </a>
            <a
              href="https://github.com/vercel-labs/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-300"
            >
              Agent Skills Spec
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
