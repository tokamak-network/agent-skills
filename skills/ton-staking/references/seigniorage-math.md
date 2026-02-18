# Seigniorage Math (RAY Arithmetic)

## Overview

Tokamak's staking system uses RAY (1e27) precision for all internal arithmetic to prevent rounding errors. Understanding RAY math is essential for:
- Calculating expected seigniorage rewards
- Building staking dashboards
- Verifying on-chain calculations

## Unit System

| Unit | Value | Decimals | Used For |
|------|-------|----------|----------|
| WAD  | 1e18  | 18       | TON balances |
| RAY  | 1e27  | 27       | WTON balances, seigniorage math |

### Conversion

```
TON (WAD) → WTON (RAY): multiply by 1e9
WTON (RAY) → TON (WAD): divide by 1e9
```

```solidity
// TON to WTON
uint256 wtonAmount = tonAmount * 1e9;

// WTON to TON
uint256 tonAmount = wtonAmount / 1e9;
```

## RAY Arithmetic Operations

The staking contracts use these internally. Know them when reading contract code.

```solidity
// RAY multiplication: (a * b) / RAY
function rmul(uint256 a, uint256 b) internal pure returns (uint256) {
    return (a * b + RAY / 2) / RAY;
}

// RAY division: (a * RAY) / b
function rdiv(uint256 a, uint256 b) internal pure returns (uint256) {
    return (a * RAY + b / 2) / b;
}

// RAY power: base^exp in RAY
function rpow(uint256 base, uint256 exp) internal pure returns (uint256) {
    // Uses exponentiation by squaring
}
```

## Seigniorage Calculation

### Per-Block Seigniorage

```
seigPerBlock = 3.92 TON (in RAY: 3.92 * 1e27)
```

### Per-Layer2 Seigniorage

Each layer2 receives seigniorage proportional to its share of total staked WTON:

```
layer2Seig = seigPerBlock * (layer2Staked / totalStaked)
```

In RAY arithmetic:
```solidity
uint256 layer2Seig = rmul(seigPerBlock, rdiv(layer2Staked, totalStaked));
```

### Per-Account Seigniorage

Within a layer2, each account receives seigniorage proportional to their stake:

```
accountSeig = layer2Seig * (accountStaked / layer2TotalStaked)
```

### Seigniorage Split

The total seigniorage per block is split into three categories:

| Category | Description | DAO-Controlled |
|----------|-------------|----------------|
| Staker Seigniorage | Distributed to all stakers | Yes (ratio) |
| PowerTON Seigniorage | PowerTON reward pool | Yes (ratio) |
| DAO Seigniorage | DAO treasury | Yes (ratio) |

The DAO can adjust these ratios via governance agendas.

### Commission

Layer2 operators may set a commission rate (also in RAY):

```
operatorReward = layer2Seig * commissionRate
stakerReward = layer2Seig * (1 - commissionRate)
```

## JavaScript/TypeScript Calculation

Using `@tokamak-network/tokamak-staking-lib`:

```typescript
import { SeigniorageCalculator } from "@tokamak-network/tokamak-staking-lib";

const calculator = new SeigniorageCalculator({
  seigPerBlock: 3920000000000000000n,  // 3.92 TON in WAD
  totalStaked: totalStakedWTON,         // RAY
  layer2Staked: layer2StakedWTON,       // RAY
});

const expectedSeig = calculator.estimateSeigniorage(blocks);
```

### Manual BigInt Calculation

```typescript
const RAY = 10n ** 27n;

function rmul(a: bigint, b: bigint): bigint {
  return (a * b + RAY / 2n) / RAY;
}

function rdiv(a: bigint, b: bigint): bigint {
  return (a * RAY + b / 2n) / b;
}

// Example: calculate share
const share = rdiv(myStake, totalStake);  // in RAY (0.xxx * 1e27)
const mySeig = rmul(seigPerBlock, share); // in RAY
```

## Common Pitfalls

| Pitfall | Explanation |
|---------|-------------|
| Mixing WAD and RAY | Never add TON (1e18) to WTON (1e27) without conversion |
| Integer overflow | RAY * RAY = 1e54, may overflow uint256 (max ~1.15e77). Safe for typical values, but watch for very large intermediate products |
| Rounding direction | `rmul` and `rdiv` round to nearest (banker's rounding with +half). Some security contexts require rounding down |
| Using `seigPerBlock` as annual rate | It's per-block, not per-year. Multiply by blocks-per-year (~2,628,000 at 12s/block) for APY estimates |
