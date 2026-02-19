# TONStarter Contract Addresses (Ethereum Mainnet)

## Staking Contracts

| Contract | Address | Purpose |
|----------|---------|---------|
| Stake1Logic | `0xcC0b93aF31d3c85416CbdF8Fc471C1D8da6768bb` | Phase 1 staking logic |
| Stake1Proxy | `0x8e539e29D80fd4cB3167409A82787f3B80bf9113` | Phase 1 staking proxy |
| Stake2Logic | `0x62c957BE256cD01695ddfE97d306A737aE179272` | Phase 2 staking logic |
| Stake2VaultProxy | `0xB9C3531f1230De8E775F386f3B57d6dCB3F0202a` | Phase 2 vault proxy |
| StakeTONFactory | `0x8Dde0854A6A6781720E0a4462a8648c89D861b16` | StakeTON instance factory |
| StakeFactory | `0x942286FC535Cab49b7C8b650369305ba8b4a2e4c` | StakeType-based factory |
| StakeRegistry | `0x4Fa71D6964a97c043CA3103407e1B3CD6b5Ab367` | Stake contract registry |

## LockTOS / sTOS

| Contract | Address | Purpose |
|----------|---------|---------|
| LockTOSv2Proxy | `0x3883F75b2BE639F9236eD230dD7202f31eaf38d5` | TOS lockup management |

## Sale Contracts

| Contract | Address | Purpose |
|----------|---------|---------|
| PublicSale | `0xF4B6ab8280f1c53e2059Dc9E5b62482c86128AC9` | Public sale logic |
| PublicSaleProxy | `0x3B75d3f628C29d357b484EA7d091faEd63419267` | Public sale proxy |
| PrivateSaleLogic | `0x06Ee22B0D4b0192766e0f73B0F665424f4F9b6e6` | Private sale logic |
| PrivateSaleProxy | `0x8B61D3EaF99fBF56603f873f2db3eEb1907AB481` | Private sale proxy |

## Uniswap V3 Staking

| Contract | Address | Purpose |
|----------|---------|---------|
| StakeUniswapV3 | `0xA4cc74701AaB6A3280C768dC669881a8a5fA1C77` | Uni V3 LP staking logic |
| StakeUniswapV3Proxy | `0xC1349A9a33A0682804c390a3968e26E5a2366153` | Uni V3 LP staking proxy |
| StakeUniswapV3Factory | `0x0cfaE39054263B9269B89568B802a69c99e67Bb7` | Uni V3 factory |

## TOSv2

| Contract | Address | Purpose |
|----------|---------|---------|
| SwapProxy | `0x30e65B3A6e6868F044944Aa0e9C5d52F8dcb138d` | TON/WTON/TOS swap |

## Tokamak Network (Referenced)

| Contract | Address | Purpose |
|----------|---------|---------|
| TON | `0x2be5e8c109e2197D077D13A82dAead6a9b3433C5` | Tokamak Network native token |
| WTON | `0xc4A11aaf6ea915Ed7Ac194161d2fC9384F15bff2` | Wrapped TON |
| DepositManager | `0x56E465f654393fa48f007Ed7346105c7195CEe43` | L2 staking deposits |
| SeigManager | `0x710936500aC59e8551331871Cbad3D33d5e0D909` | Seigniorage distribution |
| TOS | `0x409c4d8cd5d2924b9bc5509230d16a61289c8153` | TONStarter governance token |

## Token Distribution Vaults

| Vault | Allocation | Vesting |
|-------|-----------|---------|
| Liquidity Vault | 20% | 5% at launch, rest over 12 months |
| Marketing Vault | 15% | 0.7% at launch, rest over 36 months |
| Initial Contributor | 15% | 0% at launch, 36 months linear |
| DAO/Ecosystem | 25% | Governance vote after DAO launch |
| Airdrop | 5% | 10% at launch, rest over 24 months |
| Liquidity Mining | remainder | TON/TOS/LP staking rewards |

## Notes

- All upgradeable contracts use the `XxxProxy` + `XxxLogic` pattern
- Contract admin functions have been set to `0x0000...0000` after deprecation
- TOS holders can redeem via TreasuryProxy (TOS → ETH)
- Etherscan: Use "Write Contract" tab for direct interaction
