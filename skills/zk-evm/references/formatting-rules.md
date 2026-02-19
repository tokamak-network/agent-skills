# Tokamak zk-EVM Formatting Rules

Team-agreed formatting rules for the Tokamak-zk-EVM monorepo.

## Prettier Configuration

```json
{
  "printWidth": 120,
  "semi": true,
  "trailingComma": "all",
  "singleQuote": true,
  "arrowParens": "avoid"
}
```

## Philosophy: Information Density

Each line should contain one **meaningful unit of information**, not be arbitrarily broken at character limits.

### DO break lines for:
- Multiple distinct operations (`.command()`, `.option()`)
- Complex function calls with many meaningful parameters
- Objects with multiple properties

### DON'T break lines for:
- Simple constant parameters (like buffer size `32`)
- Method chaining for transformations (`.toBytes()`, `.toString()`)
- Single complex expressions (extract to variable instead)

## Examples

```typescript
// WRONG: Too many line breaks
const senderL2PubKey = jubjub.Point.BASE.multiply(
  bytesToBigInt(senderL2PrvKey),
).toBytes();

// CORRECT: One transformation chain = one line
const senderL2PubKey = jubjub.Point.BASE.multiply(bytesToBigInt(senderL2PrvKey)).toBytes();
```

```typescript
// CORRECT: Each array entry = one line (even if long)
const addresses = [
  computeAddress(keygen(privateKey1).publicKey),
  computeAddress(keygen(privateKey2).publicKey),
];

// CORRECT: Distinct operations get separate lines
program
  .command('run')
  .description('Run synthesizer for a given transaction hash')
  .argument('<txHash>', 'Ethereum transaction hash (0x...)')
  .option('-r, --rpc <url>', 'RPC URL for Ethereum node');
```

## NPM Scripts

```bash
npm run format         # Format all code
npm run format:check   # Check formatting without changes
npm run lint:fix       # Auto-fix lint issues
```

## Language-Specific Conventions

| Language | Tool | Notes |
|----------|------|-------|
| TypeScript | Prettier + ESLint | 120 char, singleQuote, trailing comma |
| Rust | rustfmt | Follow default rustfmt guidelines |
| Solidity | Solidity style guide | Standard conventions |
| Circom | — | Follow existing subcircuit patterns |

## Git Workflow

- Branch from `dev`, not `main`
- Conventional commits: `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`
- PRs target `dev` branch
- Format gradually — update existing code only when touching files
