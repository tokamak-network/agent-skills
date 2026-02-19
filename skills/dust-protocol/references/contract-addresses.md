# Dust Protocol Contract Addresses

## Ethereum Sepolia (Chain ID: 11155111)

### Core Stealth

| Contract | Address | Purpose |
|----------|---------|---------|
| ERC5564Announcer | `0x64044FfBefA7f1252DdfA931c939c19F21413aB0` | Stealth address announcements |
| ERC6538Registry | `0xb848398167054cCb66264Ec25C35F8CfB1EF1Ca7` | Stealth meta-address registry |
| StealthNameRegistry | `0x4364cd60dF5F4dC82E81346c4E64515C08f19BBc` | .tok name registration |

### ERC-4337 (Account Abstraction)

| Contract | Address | Purpose |
|----------|---------|---------|
| EntryPoint v0.6 | `0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789` | ERC-4337 EntryPoint |
| StealthAccountFactory | `0xc73fce071129c7dD7f2F930095AfdE7C1b8eA82A` | Creates stealth smart accounts |
| StealthWalletFactory | `0x1c65a6F830359f207e593867B78a303B9D757453` | Creates stealth wallets |
| DustPaymaster | `0x20C28cbF9bc462Fb361C8DAB0C0375011b81BEb2` | Sponsors gas for stealth claims |

### DustPool (Privacy Pool)

| Contract | Address | Purpose |
|----------|---------|---------|
| DustPool | `0xc95a359E66822d032A6ADA81ec410935F3a88bcD` | Privacy pool (deposit + ZK withdraw) |
| Groth16Verifier | `0x17f52f01ffcB6d3C376b2b789314808981cebb16` | On-chain ZK proof verification |

Deployment blocks: Core stealth `10251347`, DustPool `10259728`

### DustSwap (Privacy Swaps)

| Contract | Address | Purpose |
|----------|---------|---------|
| DustSwapPoolETH | `0x52FAc2AC445b6a5b7351cb809DCB0194CEa223D0` | ETH privacy swap pool |
| DustSwapPoolUSDC | `0xc788576786381d41B8F5180D0B92A15497CF72B3` | USDC privacy swap pool |
| DustSwapHook | `0x09b6a164917F8ab6e8b552E47bD3957cAe6d80C4` | Uniswap V4 hook (proof verification) |
| DustSwapVerifier | `0x1677C9c4E575C910B9bCaF398D615B9F3775d0f1` | Swap proof on-chain verifier |
| DustSwapRouter | `0x82faD70Aa95480F719Da4B81E17607EF3A631F42` | Swap routing |
| Uniswap V4 PoolManager | `0x93805603e0167574dFe2F50ABdA8f42C85002FD8` | Uniswap V4 core |

Deployment block: `10268660`

---

## Thanos Sepolia (Chain ID: 111551119090)

### Core Stealth

| Contract | Address |
|----------|---------|
| ERC5564Announcer | `0x2C2a59E9e71F2D1A8A2D447E73813B9F89CBb125` |
| ERC6538Registry | `0x9C527Cc8CB3F7C73346EFd48179e564358847296` |
| StealthNameRegistry | `0x0129DE641192920AB78eBca2eF4591E2Ac48BA59` |

### ERC-4337

| Contract | Address |
|----------|---------|
| EntryPoint v0.6 | `0x5c058Eb93CDee95d72398E5441d989ef6453D038` |
| StealthAccountFactory | `0xfE89381ae27a102336074c90123A003e96512954` |
| StealthWalletFactory | `0xbc8e75a5374a6533cD3C4A427BF4FA19737675D3` |
| DustPaymaster | `0x9e2eb36F7161C066351DC9E418E7a0620EE5d095` |

### DustPool

| Contract | Address |
|----------|---------|
| DustPool | `0x16b8c82e3480b1c5B8dbDf38aD61a828a281e2c3` |
| Groth16Verifier | `0x9914F482c262dC8BCcDa734c6fF3f5384B1E19Aa` |

Deployment blocks: Core `6272527`, DustPool `6372598`

**DustSwap not yet deployed on Thanos Sepolia.**

---

## Configuration

All chain configuration lives in `src/config/chains.ts`:
- RPC URLs
- Contract addresses
- CREATE2 creation codes
- Block explorers

## Claim Account Types

The scanner supports three account types with different claim mechanisms:

| Type | Mechanism | Gas |
|------|-----------|-----|
| ERC-4337 smart accounts | Gasless via DustPaymaster | Sponsored |
| CREATE2 wallets | Via `/api/sponsor-claim` | Sponsored |
| Legacy EOA | Direct claim if balance > 0.0001 ETH | Self-funded |
