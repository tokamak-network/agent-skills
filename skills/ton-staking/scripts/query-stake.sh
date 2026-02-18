#!/bin/bash
# query-stake.sh - Query TON staking data on-chain using cast (Foundry)
#
# Usage:
#   bash query-stake.sh <address> [network]
#
# Arguments:
#   address  - Wallet address to query
#   network  - "mainnet" (default) or "sepolia"
#
# Requires: cast (foundry) installed
# Output: JSON with staking balances

set -euo pipefail

ADDR="${1:?Usage: query-stake.sh <address> [network]}"
NETWORK="${2:-mainnet}"

# Contract addresses per network
if [ "$NETWORK" = "sepolia" ]; then
  TON="0xa30fe40285b8f5c0457dbc3b7c8a280373c40044"
  WTON="0x79e0d92670106c85e9067b56b8f674340dca0bbd"
  SEIG_MANAGER="0x2320542ae933FbAdf8f5B97cA348c7CeDA90fAd7"
  RPC_URL="${ETH_RPC_URL:-https://rpc.sepolia.org}"
else
  TON="0x2be5e8c109e2197D077D13A82dAead6a9b3433C5"
  WTON="0xc4A11aaf6ea915Ed7Ac194161d2fC9384F15bff2"
  SEIG_MANAGER="0x0b55a0f463b6defb81c6063973763951712d0e5f"
  RPC_URL="${ETH_RPC_URL:-https://eth.llamarpc.com}"
fi

# Check cast is available
if ! command -v cast &> /dev/null; then
  echo '{"error": "cast (Foundry) not found. Install: curl -L https://foundry.paradigm.xyz | bash && foundryup"}'
  exit 1
fi

# Query TON balance (18 decimals)
TON_BALANCE=$(cast call "$TON" "balanceOf(address)(uint256)" "$ADDR" --rpc-url "$RPC_URL" 2>/dev/null || echo "0")

# Query WTON balance (27 decimals)
WTON_BALANCE=$(cast call "$WTON" "balanceOf(address)(uint256)" "$ADDR" --rpc-url "$RPC_URL" 2>/dev/null || echo "0")

# Query seigPerBlock
SEIG_PER_BLOCK=$(cast call "$SEIG_MANAGER" "seigPerBlock()(uint256)" --rpc-url "$RPC_URL" 2>/dev/null || echo "0")

# Format output
cat <<EOF
{
  "network": "$NETWORK",
  "address": "$ADDR",
  "ton_balance_raw": "$TON_BALANCE",
  "wton_balance_raw": "$WTON_BALANCE",
  "seig_per_block_raw": "$SEIG_PER_BLOCK",
  "note": "TON uses 18 decimals (WAD), WTON uses 27 decimals (RAY). Divide accordingly."
}
EOF
