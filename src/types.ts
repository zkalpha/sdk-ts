/**
 * Public types for the zkAlpha SDK.
 *
 * These types describe the protocol's public surface: sellers, performance
 * metrics, tiers, and ZK performance proofs. They are the stable contract
 * between the SDK and its consumers; changes follow semver.
 *
 * Each user-supplied identifier (`Network`, `SellerHandle`, `ProofId`,
 * `EthereumAddress`) ships with a runtime type guard so callers can validate
 * untrusted input (HTTP request bodies, CLI arguments, indexer results)
 * without writing their own regexes.
 */

export type Network = 'mainnet' | 'sepolia';

export const NETWORKS: ReadonlyArray<Network> = ['mainnet', 'sepolia'];

export function isNetwork(value: unknown): value is Network {
  return value === 'mainnet' || value === 'sepolia';
}

export interface ClientOptions {
  /** Which Ethereum network the client targets. */
  network: Network;
  /** Optional Ethereum RPC URL. Defaults to a public RPC for the chosen network. */
  rpcUrl?: string;
  /** Optional indexer GraphQL URL. Defaults to the official indexer endpoint. */
  indexerUrl?: string;
}

export type Tier = 'starter' | 'verified' | 'pro';

export type SellerHandle = string;
export type ProofId = string;

/** Lowercase-hex EVM address. */
export type EthereumAddress = `0x${string}`;

const HANDLE_PATTERN = /^[a-z][a-z0-9_-]{0,63}$/;

export function isSellerHandle(value: unknown): value is SellerHandle {
  return typeof value === 'string' && HANDLE_PATTERN.test(value);
}

const PROOF_ID_HEX = /^0x[0-9a-fA-F]{1,128}$/;
const PROOF_ID_SLUG = /^[A-Za-z0-9_-]{1,128}$/;

export function isProofId(value: unknown): value is ProofId {
  return (
    typeof value === 'string' &&
    (PROOF_ID_HEX.test(value) || PROOF_ID_SLUG.test(value))
  );
}

const ADDRESS_PATTERN = /^0x[0-9a-fA-F]{40}$/;

export function isEthereumAddress(value: unknown): value is EthereumAddress {
  return typeof value === 'string' && ADDRESS_PATTERN.test(value);
}

export interface SellerMetrics {
  /** Cumulative return over the verification window, expressed as a decimal (0.42 = +42%). */
  totalReturn: number;
  /** Risk-adjusted return quality. */
  sharpe: number;
  /** Worst peak-to-trough drawdown over the window, as a positive decimal (0.18 = -18%). */
  maxDrawdown: number;
  /** Fraction of trades that were profitable, in `[0, 1]`. */
  winRate: number;
  /** Average position holding time in seconds. */
  avgHoldSeconds: number;
  /** Composite consistency score in `[0, 100]`. */
  consistencyScore: number;
}

export interface Seller {
  handle: SellerHandle;
  tier: Tier;
  /** Latest verified performance metrics. */
  metrics: SellerMetrics;
  /** ID of the most recent ZK performance proof published on-chain. */
  latestProofId: ProofId;
}

export interface Proof {
  id: ProofId;
  seller: SellerHandle;
  /** Unix timestamp (seconds) at which the proof was attested on-chain. */
  attestedAt: number;
  /** Verifier contract address that accepted the proof. */
  verifier: EthereumAddress;
}
