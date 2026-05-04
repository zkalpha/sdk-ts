# Changelog

All notable changes to `@zkalpha/sdk` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial public scaffold: `Client`, `VERSION`, `ZkAlphaError`, `NotImplementedError`.
- Stable public types: `Network`, `Tier`, `Seller`, `SellerHandle`, `SellerMetrics`, `Proof`, `ProofId`, `EthereumAddress`, `ClientOptions`.
- Runtime type guards: `isNetwork`, `isSellerHandle`, `isProofId`, `isEthereumAddress`.
- Constructor input validation with structured error subclasses: `InvalidNetworkError`, `InvalidHandleError`, `InvalidProofIdError`, `InvalidUrlError`. All carry the offending value on `received` and chain the underlying cause via `Error.cause` where applicable.
- Default `rpcUrl` and `indexerUrl` per network so `Client` fields are non-nullable after construction.
- Per-method input validation: `seller`, `verifyProof`, and `proof` reject malformed identifiers before reaching the protocol layer.
- ESM + CJS dual build via tsup, with `.d.ts` emitted.
- Vitest suite (19 tests) covering construction, defaults, URL validation, error hierarchy, runtime guards, and method input validation.
- CI on Node 20 and 22 (typecheck, test, build).
