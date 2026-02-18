# TON Staking Contract Addresses

## Mainnet (Ethereum)

### Core Staking

| Contract | Address |
|----------|---------|
| TON (ERC20) | `0x2be5e8c109e2197D077D13A82dAead6a9b3433C5` |
| WTON (Wrapped TON, 27 decimals) | `0xc4A11aaf6ea915Ed7Ac194161d2fC9384F15bff2` |
| SeigManagerProxy | `0x0b55a0f463b6defb81c6063973763951712d0e5f` |
| DepositManagerProxy | `0x0b58ca72b12f01fc05f8f252e226f3e2089bd00e` |
| Layer2RegistryProxy | `0x0b3E174A2170083e770D5d4Cf56774D221b7063e` |
| PowerTONProxy | `0x970298189050aBd4dc4F119ccae14ee145ad9371` |

### Known Layer2 Operators (Mainnet)

These are layer2 addresses registered in the staking system. Use them as the `layer2` parameter in `stakeOf()`, `deposit()`, etc.

| Operator | Layer2 Address |
|----------|---------------|
| Tokamak Network (Official) | Check `Layer2Registry.numLayer2s()` and iterate |

> To get the current list of all registered layer2 operators, call `Layer2Registry.numLayer2s()` then `Layer2Registry.layer2ByIndex(i)` for each index.

## Sepolia Testnet

| Contract | Address |
|----------|---------|
| TON | `0xa30fe40285b8f5c0457dbc3b7c8a280373c40044` |
| WTON | `0x79e0d92670106c85e9067b56b8f674340dca0bbd` |
| SeigManagerProxy | `0x2320542ae933FbAdf8f5B97cA348c7CeDA90fAd7` |
| DepositManagerProxy | `0x90ffcc7F168DceDBEF1Cb6c6eB00cA73F922956F` |

## ABI Snippets

### SeigManager Key Functions

```json
[
  {
    "name": "stakeOf",
    "type": "function",
    "stateMutability": "view",
    "inputs": [
      { "name": "layer2", "type": "address" },
      { "name": "account", "type": "address" }
    ],
    "outputs": [{ "name": "", "type": "uint256" }]
  },
  {
    "name": "uncommittedStakeOf",
    "type": "function",
    "stateMutability": "view",
    "inputs": [
      { "name": "layer2", "type": "address" },
      { "name": "account", "type": "address" }
    ],
    "outputs": [{ "name": "", "type": "uint256" }]
  },
  {
    "name": "seigPerBlock",
    "type": "function",
    "stateMutability": "view",
    "inputs": [],
    "outputs": [{ "name": "", "type": "uint256" }]
  },
  {
    "name": "commissionRates",
    "type": "function",
    "stateMutability": "view",
    "inputs": [{ "name": "layer2", "type": "address" }],
    "outputs": [{ "name": "", "type": "uint256" }]
  },
  {
    "name": "coinages",
    "type": "function",
    "stateMutability": "view",
    "inputs": [{ "name": "layer2", "type": "address" }],
    "outputs": [{ "name": "", "type": "address" }]
  }
]
```

### DepositManager Key Functions

```json
[
  {
    "name": "deposit",
    "type": "function",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "layer2", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ],
    "outputs": [{ "name": "", "type": "bool" }]
  },
  {
    "name": "requestWithdrawal",
    "type": "function",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "layer2", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ],
    "outputs": [{ "name": "", "type": "bool" }]
  },
  {
    "name": "processRequest",
    "type": "function",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "layer2", "type": "address" },
      { "name": "receiveTON", "type": "bool" }
    ],
    "outputs": [{ "name": "", "type": "bool" }]
  }
]
```

### TON/WTON Conversion

```json
[
  {
    "name": "swapFromTON",
    "type": "function",
    "stateMutability": "nonpayable",
    "inputs": [{ "name": "tonAmount", "type": "uint256" }],
    "outputs": [{ "name": "", "type": "bool" }]
  },
  {
    "name": "swapToTON",
    "type": "function",
    "stateMutability": "nonpayable",
    "inputs": [{ "name": "wtonAmount", "type": "uint256" }],
    "outputs": [{ "name": "", "type": "bool" }]
  }
]
```

## ethers.js Quick Reference

```typescript
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("https://eth.llamarpc.com");

// SeigManager
const seigManager = new ethers.Contract(
  "0x0b55a0f463b6defb81c6063973763951712d0e5f",
  ["function stakeOf(address,address) view returns (uint256)",
   "function seigPerBlock() view returns (uint256)"],
  provider
);

// Query staked amount (returns WTON, 27 decimals)
const staked = await seigManager.stakeOf(layer2Address, accountAddress);
console.log("Staked WTON:", ethers.formatUnits(staked, 27));
```

## viem Quick Reference

```typescript
import { createPublicClient, http, formatUnits } from "viem";
import { mainnet } from "viem/chains";

const client = createPublicClient({
  chain: mainnet,
  transport: http(),
});

const staked = await client.readContract({
  address: "0x0b55a0f463b6defb81c6063973763951712d0e5f",
  abi: [{ name: "stakeOf", type: "function", stateMutability: "view",
    inputs: [{ name: "layer2", type: "address" }, { name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }] }],
  functionName: "stakeOf",
  args: [layer2Address, accountAddress],
});

console.log("Staked WTON:", formatUnits(staked, 27));
```
