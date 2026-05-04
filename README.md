# @zkalpha/sdk

[![CI](https://github.com/zkalpha/sdk-ts/actions/workflows/ci.yml/badge.svg)](https://github.com/zkalpha/sdk-ts/actions/workflows/ci.yml)
[![npm](https://img.shields.io/badge/npm-pre--alpha-orange)](https://www.npmjs.com/package/@zkalpha/sdk)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

The official TypeScript SDK for the [zkAlpha](https://zkalpha.app) protocol — a verifiable trading-signal marketplace on Ethereum.

Stable types for the protocol primitives shipped today (sellers, performance metrics, ZK proofs) and a typed `Client` entry point. Listings, subscriptions, signals, badges, and refunds will land as the corresponding on-chain surface stabilises, on a path forward to wagmi/viem-backed on-chain calls and live signal subscriptions.

## Status

🚧 **Pre-alpha.** APIs are subject to change before `v1.0`. Method bodies currently throw `NotImplementedError`; the public types and exports are stable enough to design against.

## Install

```bash
pnpm add @zkalpha/sdk
# or
npm install @zkalpha/sdk
# or
yarn add @zkalpha/sdk
```

Requires **Node.js 20+**.

## Quickstart

```ts
import { Client, NotImplementedError } from '@zkalpha/sdk';

const client = new Client({ network: 'mainnet' });

try {
  const seller = await client.seller('trader_x9');
  console.log(seller.tier, seller.metrics.sharpe, seller.metrics.maxDrawdown);
} catch (err) {
  if (err instanceof NotImplementedError) {
    console.log('coming in v0.1.0 — track progress in the GitHub issues');
  }
}
```

## What's exported today

| Export                  | Status      |
|-------------------------|-------------|
| `Client`                | constructor + input validation stable; method bodies stub |
| `VERSION`               | stable      |
| `ZkAlphaError`          | stable      |
| `NotImplementedError`   | stable      |
| `InvalidNetworkError`   | stable      |
| `InvalidHandleError`    | stable      |
| `InvalidProofIdError`   | stable      |
| `InvalidUrlError`       | stable      |
| `isNetwork`             | stable      |
| `isSellerHandle`        | stable      |
| `isProofId`             | stable      |
| `isEthereumAddress`     | stable      |
| `NETWORKS`              | stable      |
| `Network`               | stable type |
| `Tier`                  | stable type |
| `Seller`                | stable type |
| `SellerHandle`          | stable type |
| `SellerMetrics`         | stable type |
| `Proof`                 | stable type |
| `ProofId`               | stable type |
| `EthereumAddress`       | stable type |
| `ClientOptions`         | stable type |

## Documentation

Full API reference: [docs.zkalpha.app/sdk/typescript](https://docs.zkalpha.app/sdk/typescript)

## Local development

```bash
pnpm install
pnpm typecheck   # strict TS
pnpm test        # vitest
pnpm build       # tsup → dist/ (esm + cjs + d.ts)
```

## Contributing

Issues and PRs welcome — see [`CONTRIBUTING.md`](CONTRIBUTING.md). All contributors are expected to follow the [`Code of Conduct`](CODE_OF_CONDUCT.md).

## Security

For vulnerability disclosure see [zkalpha/bug-bounty](https://github.com/zkalpha/bug-bounty) and [`SECURITY.md`](SECURITY.md). Do not open public issues for security findings.

## License

[MIT](LICENSE)
