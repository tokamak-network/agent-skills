#!/bin/bash
# verify-addresses.sh - Verify Tokamak contract addresses are live on-chain
#
# Usage:
#   bash verify-addresses.sh [network]
#
# Arguments:
#   network - "mainnet" (default) or "sepolia"
#
# Requires: cast (foundry) installed
# Output: JSON verification results

set -euo pipefail

NETWORK="${1:-mainnet}"

if [ "$NETWORK" = "sepolia" ]; then
  TON="0xa30fe40285b8f5c0457dbc3b7c8a280373c40044"
  WTON="0x79e0d92670106c85e9067b56b8f674340dca0bbd"
  SEIG_MANAGER="0x2320542ae933FbAdf8f5B97cA348c7CeDA90fAd7"
  DEPOSIT_MANAGER="0x90ffcc7F168DceDBEF1Cb6c6eB00cA73F922956F"
  RPC_URL="${ETH_RPC_URL:-https://rpc.sepolia.org}"
else
  TON="0x2be5e8c109e2197D077D13A82dAead6a9b3433C5"
  WTON="0xc4A11aaf6ea915Ed7Ac194161d2fC9384F15bff2"
  SEIG_MANAGER="0x0b55a0f463b6defb81c6063973763951712d0e5f"
  DEPOSIT_MANAGER="0x0b58ca72b12f01fc05f8f252e226f3e2089bd00e"
  RPC_URL="${ETH_RPC_URL:-https://eth.llamarpc.com}"
fi

if ! command -v cast &> /dev/null; then
  echo '{"error": "cast (Foundry) not found. Install: curl -L https://foundry.paradigm.xyz | bash && foundryup"}'
  exit 1
fi

# EIP-1967 implementation storage slot
IMPL_SLOT="0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc"

verify_contract() {
  local name="$1"
  local addr="$2"
  local check_fn="$3"

  local code
  code=$(cast code "$addr" --rpc-url "$RPC_URL" 2>/dev/null || echo "")

  if [ -z "$code" ] || [ "$code" = "0x" ]; then
    echo "  \"$name\": { \"address\": \"$addr\", \"status\": \"NO_CODE\", \"live\": false }"
    return
  fi

  if [ -n "$check_fn" ]; then
    local result
    result=$(cast call "$addr" "$check_fn" --rpc-url "$RPC_URL" 2>/dev/null || echo "CALL_FAILED")
    echo "  \"$name\": { \"address\": \"$addr\", \"status\": \"LIVE\", \"live\": true, \"check\": \"$result\" }"
  else
    echo "  \"$name\": { \"address\": \"$addr\", \"status\": \"LIVE\", \"live\": true }"
  fi
}

check_proxy() {
  local name="$1"
  local addr="$2"

  local impl
  impl=$(cast storage "$addr" "$IMPL_SLOT" --rpc-url "$RPC_URL" 2>/dev/null || echo "0x0")

  if [ "$impl" = "0x0000000000000000000000000000000000000000000000000000000000000000" ]; then
    echo "  \"${name}_impl\": \"not_a_proxy_or_different_slot\""
  else
    local impl_addr
    impl_addr="0x$(echo "$impl" | tail -c 41 | head -c 40)"
    echo "  \"${name}_impl\": \"$impl_addr\""
  fi
}

echo "{"
echo "  \"network\": \"$NETWORK\","

verify_contract "TON" "$TON" "symbol()(string)"
echo ","
verify_contract "WTON" "$WTON" "symbol()(string)"
echo ","
verify_contract "SeigManagerProxy" "$SEIG_MANAGER" "seigPerBlock()(uint256)"
echo ","
verify_contract "DepositManagerProxy" "$DEPOSIT_MANAGER" ""
echo ","

check_proxy "SeigManager" "$SEIG_MANAGER"
echo ","
check_proxy "DepositManager" "$DEPOSIT_MANAGER"

echo ""
echo "}"
