# Tokamak Network Agent Skills

**English** | [한국어](README.ko.md)

AI agent skills for developing on the [Tokamak Network](https://tokamak.network) ecosystem. Provides domain-specific knowledge for TON staking, Thanos L2 rollups, smart contract patterns, and more.

Built on the [Agent Skills](https://github.com/vercel-labs/skills) specification. Works with Claude Code, Cursor, Copilot, and 27+ other AI coding agents.

## Quick Start

```bash
# 1. Install all Tokamak skills
npx skills add tokamak-network/agent-skills --all -a claude-code

# 2. Install core rules into CLAUDE.md (always loaded, 100% reliable)
bash ~/.claude/skills/tokamak-overview/scripts/setup.sh --project
```

Install a specific skill only:

```bash
npx skills add tokamak-network/agent-skills --skill ton-staking -a claude-code
```

### Recommended: Pair with ethskills (base layer)

Tokamak skills assume familiarity with Ethereum fundamentals. For best results, install [ethereum-wingman](https://github.com/austintgriffith/ethereum-wingman) as a base layer:

```bash
# Ethereum base layer
npx skills add austintgriffith/ethereum-wingman -a claude-code

# Tokamak specialized layer
npx skills add tokamak-network/skills --all -a claude-code
```

## Available Skills

| Skill | Description |
|-------|-------------|
| **tokamak-overview** | Ecosystem overview and skill routing — start here |
| **ton-staking** | TON/WTON staking, seigniorage, SeigManager/DepositManager |
| **tokamak-contracts** | Contract addresses, proxy patterns, TON/WTON conversion |
| **thanos-l2** | Thanos L2 (OP Stack fork) development and monorepo navigation |
| **zk-evm** | Tokamak zk-EVM pipeline: Synthesizer, QAP compiler, prover, verifier |
| **private-app-channels** | L2 state channels with ZK proof verification (channel lifecycle) |
| **dust-protocol** | Stealth transfers, privacy swaps, DustPool, .tok names |
| **tonstarter** | TONStarter launchpad, TOS/sTOS/LTOS tokens, IDO (deprecated) |
| **cross-trade** | CrossTrade fast withdrawal protocol (coming soon) |
| **dao-governance** | DAO agenda creation and governance (coming soon) |

## Architecture: 3-Tier Context Loading

Skills are designed for maximum context efficiency:

```
Tier 1: SKILL.md        — Always loaded on activation (~200 lines)
                           Core rules, common mistakes, quick reference

Tier 2: references/     — Loaded on demand by agent
                           Detailed ABI, full address lists, deep guides

Tier 3: scripts/        — Executed only, source not loaded
                           On-chain queries, environment checks
                           Only script OUTPUT enters agent context
```

This design reduces context consumption by ~75% compared to a single large file.

## Key Conventions

These apply across all Tokamak contracts:

- **WTON uses 27 decimals** (RAY), TON uses 18 decimals (WAD)
- All upgradeable contracts follow the **`XxxProxy` + `XxxLogic`** pattern
- Deprecated repos are prefixed with `DEPRECATED-`
- npm packages are scoped under `@tokamak-network/`

## Repository Structure

```
skills/
├── tokamak-overview/       # Ecosystem routing
│   └── SKILL.md
├── ton-staking/            # Staking & seigniorage
│   ├── SKILL.md
│   ├── references/
│   └── scripts/
├── tokamak-contracts/      # Contract patterns & addresses
│   ├── SKILL.md
│   ├── references/
│   └── scripts/
├── thanos-l2/              # Thanos L2 development
│   ├── SKILL.md
│   └── references/
├── zk-evm/                 # zk-EVM pipeline (Synthesizer, prover)
│   ├── SKILL.md
│   └── references/
├── private-app-channels/   # L2 state channels with ZK proofs
│   ├── SKILL.md
│   └── references/
├── dust-protocol/          # Stealth transfers & privacy swaps
│   ├── SKILL.md
│   └── references/
├── tonstarter/             # TONStarter launchpad (deprecated)
│   ├── SKILL.md
│   └── references/
├── cross-trade/            # Fast withdrawals (coming soon)
│   ├── SKILL.md
│   └── references/
└── dao-governance/         # DAO governance (coming soon)
    ├── SKILL.md
    └── references/
```

## Contributing

1. Each skill directory must be kebab-case and contain a `SKILL.md`
2. Keep `SKILL.md` under 500 lines
3. Put detailed content in `references/`
4. Use `scripts/` for on-chain queries (output only enters context)
5. Follow the WRONG/CORRECT pattern for common mistakes

## Links

- [Tokamak Network](https://tokamak.network)
- [Docs](https://docs.tokamak.network)
- [GitHub](https://github.com/tokamak-network)
- [Agent Skills Spec](https://github.com/vercel-labs/skills)

## License

MIT
