# Channel Lifecycle Deep Dive

## Channel State Enum

```solidity
enum ChannelState {
    None,        // 0 - Channel doesn't exist
    Initialized, // 1 - Created, awaiting deposits & initialization
    Open,        // 2 - Active, can execute L2 transactions
    Closing,     // 3 - Proof submitted, awaiting final verification
    Closed       // 4 - Finalized, ready for withdrawals
}
```

## UI Page Mapping

| State | Value | UI Page | Leader Actions |
|-------|-------|---------|----------------|
| None | 0 | state0 (edge case) | — |
| Initialized | 1 | `/state-explorer/deposit` | Initialize State |
| Open | 2 | `/state-explorer/transaction` | Submit Proof |
| Closing | 3 | `/state-explorer/state3` | Close Channel |
| Closed | 4 | `/state-explorer/withdraw` | — |

## Leader vs Participant Permissions

Only the channel **leader** (first participant in `openChannel()`) can:
- Initialize channel state (generate and submit Groth16 proof)
- Approve or reject submitted transaction proofs
- Submit proofs on-chain
- Close the channel

All participants can:
- Deposit tokens (with MPT key registration)
- Execute L2 transactions
- Submit transaction proofs for leader review
- Withdraw after channel closure

## Proof Status Flow

```
Generated → proofs/{proofKey}/
    ↓
Submitted → submittedProofs/      (participant submits for review)
    ↓
Approved  → verifiedProofs/       (leader approves)
    or
Rejected  → rejectedProofs/       (leader rejects)
```

## Proof Types

### A. Initialize State Proof (Browser — snarkjs)

Generated in-browser when the leader initializes the channel state.

**Circuit files**: `public/zk-assets/wasm/` and `public/zk-assets/zkey/`

**Tree sizes**: 16, 32, 64, 128 leaves (auto-selected by participant count)

**Flow**:
1. Collect MPT keys and deposits from on-chain
2. Build Merkle tree input
3. Generate Groth16 proof in browser via snarkjs
4. Call `initializeChannelState(channelId, proof)`

**Key files**:
- `lib/clientProofGeneration.ts` — Main proof generation logic
- `app/state-explorer/_hooks/useGenerateInitialProof.ts` — React hook

### B. Transaction Proof (Server — Tokamak-Zk-EVM)

Generated server-side for L2 ERC20 transfers.

**API endpoint**: `POST /api/tokamak-zk-evm`

**CLI commands** (via Tokamak-Zk-EVM submodule):
```bash
tokamak-cli --synthesize <input.json>   # Execute L2 tx, generate trace
tokamak-cli --prove                      # Generate ZK proof
tokamak-cli --preprocess                 # Prepare verification data
tokamak-cli --verify                     # Must pass before extraction
tokamak-cli --extract-proof <output.zip> # Package proof + state snapshot
```

**Flow**:
1. User signs L2 transaction (ERC20 transfer)
2. API calls `--synthesize` with transaction data
3. If `includeProof=true`:
   - Run `--prove` → `--preprocess` → `--verify`
   - Only if verification passes: `--extract-proof`
4. Return ZIP with proof and state snapshot

**Key files**:
- `app/api/tokamak-zk-evm/route.ts` — API endpoint
- `app/state-explorer/_hooks/useSynthesizer.ts` — React hook
- `Tokamak-Zk-EVM/` — Git submodule

## Environment Setup

```bash
# .env
RPC_URL='https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY'
NEXT_PUBLIC_ALCHEMY_API_KEY='YOUR_KEY'
```

## Contract Hook Patterns

```typescript
import { useBridgeCoreRead } from "@/hooks/contract";

// Read channel state
const { data: state } = useBridgeCoreRead({
  functionName: "getChannelState",
  args: [channelId],
  query: { enabled: !!channelId },
});

// Check participant status
// State < 2: use isChannelWhitelisted
// State >= 2: use getChannelParticipants
```

## Channel ID Format

- Stored as `bytes32` in smart contract
- Displayed truncated: `0x1234...5678`
- Normalized to **lowercase** in local DB operations

## FROST Signatures (Planned)

`packages/frost/` contains FROST (Flexible Round-Optimized Schnorr Threshold) signature implementation. Currently **not in use** — planned for multi-signature verification in future versions.
