#!/bin/bash
# setup.sh - Install Tokamak Network core rules into CLAUDE.md
#
# Usage:
#   bash setup.sh [--global | --project]
#
# --global   Install to ~/.claude/CLAUDE.md (applies to all projects)
# --project  Install to .claude/CLAUDE.md (current project only, default)
#
# Idempotent: safe to run multiple times.

set -euo pipefail

MODE="${1:---project}"
MARKER="<!-- tokamak-network-rules -->"

RULES=$(cat <<'RULES_EOF'
<!-- tokamak-network-rules -->
## Tokamak Network Core Rules

> Auto-installed by [tokamak-network/agent-skills](https://github.com/tokamak-network/agent-skills).
> These rules are ALWAYS loaded to prevent common Tokamak development mistakes.

### Token Decimals (Critical)

| Token | Decimals | Unit | Example |
|-------|----------|------|---------|
| TON   | 18       | WAD  | `100 * 1e18` |
| WTON  | 27       | RAY  | `100 * 1e27` |

- **All staking functions return WTON (27 decimals)**
- Use `ethers.formatUnits(value, 27)` for WTON, never `formatEther`
- Convert TON→WTON: multiply by `1e9`. WTON→TON: divide by `1e9`

### Proxy Pattern

All Tokamak upgradeable contracts use `XxxProxy` + `XxxLogic`:
- **Always call the Proxy address** (holds state)
- **Use the Logic ABI** (defines functions)
- Never send tokens to the Logic address

### Key Contract Addresses (Mainnet)

| Contract | Address |
|----------|---------|
| TON | `0x2be5e8c109e2197D077D13A82dAead6a9b3433C5` |
| WTON | `0xc4A11aaf6ea915Ed7Ac194161d2fC9384F15bff2` |
| SeigManagerProxy | `0x0b55a0f463b6defb81c6063973763951712d0e5f` |
| DepositManagerProxy | `0x0b58ca72b12f01fc05f8f252e226f3e2089bd00e` |

### Key Contract Addresses (Sepolia)

| Contract | Address |
|----------|---------|
| TON | `0xa30fe40285b8f5c0457dbc3b7c8a280373c40044` |
| WTON | `0x79e0d92670106c85e9067b56b8f674340dca0bbd` |
| SeigManagerProxy | `0x2320542ae933FbAdf8f5B97cA348c7CeDA90fAd7` |
| DepositManagerProxy | `0x90ffcc7F168DceDBEF1Cb6c6eB00cA73F922956F` |

### Conventions

- npm packages: `@tokamak-network/` scope
- Deprecated repos: `DEPRECATED-` prefix
- Thanos L2 = OP Stack Bedrock fork (current), Titan L2 = legacy (pre-Bedrock)
- DAO controls all contract upgrades — no admin keys
<!-- /tokamak-network-rules -->
RULES_EOF
)

if [ "$MODE" = "--global" ]; then
  TARGET_DIR="$HOME/.claude"
  TARGET="$TARGET_DIR/CLAUDE.md"
  LABEL="global (~/.claude/CLAUDE.md)"
else
  TARGET_DIR=".claude"
  TARGET="$TARGET_DIR/CLAUDE.md"
  LABEL="project (.claude/CLAUDE.md)"
fi

# Create directory if needed
mkdir -p "$TARGET_DIR"

# Check if already installed
if [ -f "$TARGET" ] && grep -q "$MARKER" "$TARGET" 2>/dev/null; then
  echo "{\"status\": \"already_installed\", \"target\": \"$TARGET\", \"message\": \"Tokamak rules already present in $LABEL\"}"
  exit 0
fi

# Append rules (create file if needed)
if [ -f "$TARGET" ]; then
  printf "\n\n%s\n" "$RULES" >> "$TARGET"
else
  printf "%s\n" "$RULES" > "$TARGET"
fi

echo "{\"status\": \"installed\", \"target\": \"$TARGET\", \"message\": \"Tokamak core rules added to $LABEL\"}"
