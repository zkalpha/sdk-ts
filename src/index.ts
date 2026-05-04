/**
 * @zkalpha/sdk — Official TypeScript SDK for the zkAlpha protocol.
 *
 * Documentation: https://docs.zkalpha.io
 * Source:        https://github.com/zkalpha/sdk-ts
 *
 * Status: pre-alpha. APIs are subject to change before v1.0.
 */

export { VERSION } from './version.js';

export type {
  ClientOptions,
  EthereumAddress,
  Network,
  Proof,
  ProofId,
  Seller,
  SellerHandle,
  SellerMetrics,
  Tier,
} from './types.js';

export {
  NETWORKS,
  isEthereumAddress,
  isNetwork,
  isProofId,
  isSellerHandle,
} from './types.js';

export {
  InvalidHandleError,
  InvalidNetworkError,
  InvalidProofIdError,
  InvalidUrlError,
  NotImplementedError,
  ZkAlphaError,
} from './errors.js';

export { Client } from './client.js';
