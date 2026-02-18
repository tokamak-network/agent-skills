# Thanos Monorepo Guide

Detailed guide to navigating the `tokamak-thanos` monorepo.

**Source**: https://github.com/tokamak-network/tokamak-thanos

## Go Components (cmd/)

### op-node

The rollup node that derives the L2 chain from L1 data.

- **Role**: Reads L1 deposits/batches and constructs L2 blocks
- **Key config**: `rollup.json` (chain genesis, system config)
- **Entry**: `op-node/cmd/main.go`
- **APIs**: `optimism_outputAtBlock`, `optimism_syncStatus`

### op-batcher

Batches L2 transactions and submits them to L1.

- **Role**: Compresses L2 tx batches and posts them as L1 calldata or blobs
- **Key config**: Max channel size, compression ratio, DA layer
- **Entry**: `op-batcher/cmd/main.go`
- **Critical**: Batcher downtime = L2 can't finalize

### op-proposer

Proposes L2 state output roots to L1.

- **Role**: Periodically posts `OutputRoot` to L1 `L2OutputOracleProxy`
- **Key config**: Proposal interval, L2 block lag
- **Entry**: `op-proposer/cmd/main.go`
- **Critical**: Proposer downtime = withdrawals can't be proven

### op-challenger

Handles fault dispute resolution.

- **Role**: Monitors proposals and challenges invalid ones
- **Entry**: `op-challenger/cmd/main.go`
- **Game types**: Fault proof game, permissioned game

### op-chain-ops

Tooling for chain operations.

- **genesis creation**: `op-chain-ops/genesis/`
- **state surgery**: Migrate state between chain versions
- **deploy scripts**: L1 contract deployment helpers

## Solidity Packages

### packages/contracts-bedrock/

Core L1 and L2 contracts.

```
src/
├── L1/
│   ├── OptimismPortal.sol      # L1→L2 message entry point
│   ├── L1CrossDomainMessenger.sol  # High-level L1→L2 messaging
│   ├── L1StandardBridge.sol    # ETH/ERC20 L1→L2 bridge
│   ├── L2OutputOracle.sol      # Stores L2 state roots
│   └── SystemConfig.sol        # On-chain L2 system configuration
├── L2/
│   ├── L2CrossDomainMessenger.sol  # High-level L2→L1 messaging
│   ├── L2StandardBridge.sol    # ETH/ERC20 L2→L1 bridge
│   ├── L2ToL1MessagePasser.sol # Low-level L2→L1 message
│   └── GasPriceOracle.sol      # L1 data fee calculation
├── universal/
│   ├── CrossDomainMessenger.sol    # Shared messenger logic
│   └── StandardBridge.sol          # Shared bridge logic
└── vendor/                     # Third-party contracts
```

### deploy-config/

Network configuration files for deployments:

```
deploy-config/
├── devnetL1.json          # Local devnet
├── devnetL1-template.json # Template for new networks
└── getting-started.json   # Minimal config for tutorials
```

Key fields in deploy config:

```json
{
  "l1ChainID": 1,
  "l2ChainID": 55004,
  "l2BlockTime": 2,
  "maxSequencerDrift": 600,
  "sequencerWindowSize": 3600,
  "channelTimeout": 300,
  "l1StartingBlockTag": "0x...",
  "l2OutputOracleSubmissionInterval": 120,
  "finalizationPeriodSeconds": 604800
}
```

### packages/sdk/

The `@tokamak-network/thanos-sdk` package.

Key exports:
- `CrossChainMessenger`: High-level L1↔L2 messaging
- `asL2Provider`: Wraps ethers provider with gas estimation
- `MessageStatus`: Track message status (L1→L2 or L2→L1)
- `CONTRACT_ADDRESSES`: Predefined addresses per network

## Build & Test

### Prerequisites

- Go 1.21+
- Node.js 18+
- Foundry (for Solidity tests)
- Docker (for devnet)
- Make

### Build Commands

```bash
# Build all Go binaries
make build

# Build specific component
make op-node
make op-batcher

# Install Node dependencies
cd packages/contracts-bedrock && pnpm install

# Run Solidity tests
cd packages/contracts-bedrock && forge test

# Run Go tests
go test ./op-node/...
go test ./op-batcher/...
```

### Devnet

```bash
# Start full devnet (L1 + L2 + all services)
make devnet-up

# Stop devnet
make devnet-down

# View devnet logs
make devnet-logs

# Reset devnet state
make devnet-clean
```

## Deployment via Rollup Hub

For production deployments, use the Tokamak Rollup Hub SDKv1 instead of manual setup:

```bash
# Install SDKv1
npm install -g @tokamak-network/rollup-sdk

# Deploy devnet
rollup-sdk deploy --network devnet

# Deploy testnet (Sepolia)
rollup-sdk deploy --network testnet
```

The Rollup Hub handles:
- L1 contract deployment
- Genesis generation
- Service configuration (batcher, proposer, node)
- Chain metadata registration
- Bridge setup

See: https://docs.tokamak.network for full deployment guides.
