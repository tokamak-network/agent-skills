# Tokamak Proxy Pattern (XxxProxy + XxxLogic)

## Overview

All upgradeable Tokamak contracts follow a consistent proxy-delegate pattern. Understanding this is critical for:
- Correctly encoding function calls
- Reading on-chain state
- Not accidentally calling the wrong address

## Architecture

```
                    ┌─────────────────────────┐
User / Agent ──────│   XxxProxy (storage)     │
                    │   - delegates all calls  │
                    │   - holds all state      │
                    │   - address never changes│
                    └────────────┬────────────┘
                                 │ delegatecall
                    ┌────────────▼────────────┐
                    │   XxxLogic (code only)   │
                    │   - stateless            │
                    │   - replaceable via DAO  │
                    │   - provides ABI         │
                    └─────────────────────────┘
```

## Rules

1. **Always call the Proxy address** — it holds storage and routes calls
2. **Use the Logic ABI** — the Proxy doesn't define its own functions
3. **Never send ETH/tokens to the Logic address** — they'll be lost
4. **Logic upgrades are DAO-controlled** — only DAO agendas can change the implementation

## Known Proxy Pairs

| Proxy | Purpose |
|-------|---------|
| SeigManagerProxy | Seigniorage distribution and staking queries |
| DepositManagerProxy | Staking deposits and withdrawals |
| Layer2RegistryProxy | Registry of all layer2 operators |
| PowerTONProxy | PowerTON governance power tracking |
| L1CrossTradeProxy | CrossTrade fast withdrawal on L1 |
| L2CrossTradeProxy | CrossTrade fast withdrawal on L2 |

## Storage Slot

The implementation address is stored at the EIP-1967 slot:

```
slot = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc
     = bytes32(uint256(keccak256("eip1967.proxy.implementation")) - 1)
```

### Reading the Implementation

```bash
# Using cast (Foundry)
cast storage 0x0b55a0f463b6defb81c6063973763951712d0e5f \
  0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc \
  --rpc-url https://eth.llamarpc.com
```

```typescript
// Using ethers.js
const implSlot = "0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc";
const implAddress = await provider.getStorage(proxyAddress, implSlot);
console.log("Implementation:", ethers.getAddress("0x" + implAddress.slice(26)));
```

## Upgrade Process

Upgrades happen exclusively through DAO governance:

```
1. Deploy new XxxLogic contract
2. Create DAO agenda: "upgradeTo(newLogicAddress)"
3. DAO members vote on the agenda
4. If approved, agenda executes upgradeTo on the Proxy
5. All future delegatecalls go to new Logic
```

The storage layout must remain compatible between Logic versions. New variables can only be appended, never reordered or removed.

## Common Mistakes

| Mistake | Consequence | Fix |
|---------|-------------|-----|
| Calling Logic address directly | Reads Logic's own storage (empty/wrong) | Call the Proxy address |
| Sending tokens to Logic | Tokens are irretrievable | Send to the Proxy |
| Assuming fixed implementation | Implementation changes after DAO upgrade | Always read current implementation if you need the Logic address |
| Not checking EIP-1967 slot | May miss proxy contracts | Check slot before assuming an address is a regular contract |
