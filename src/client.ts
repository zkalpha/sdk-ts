import {
  InvalidHandleError,
  InvalidNetworkError,
  InvalidProofIdError,
  InvalidUrlError,
  NotImplementedError,
} from './errors.js';
import {
  isNetwork,
  isProofId,
  isSellerHandle,
  NETWORKS,
  type ClientOptions,
  type Network,
  type Proof,
  type ProofId,
  type Seller,
  type SellerHandle,
} from './types.js';

const DEFAULT_RPC_URL: Readonly<Record<Network, string>> = {
  mainnet: 'https://ethereum-rpc.publicnode.com',
  sepolia: 'https://ethereum-sepolia-rpc.publicnode.com',
};

const DEFAULT_INDEXER_URL: Readonly<Record<Network, string>> = {
  mainnet: 'https://api.zkalpha.io/graphql',
  sepolia: 'https://api.sepolia.zkalpha.io/graphql',
};

function assertHttpUrl(field: string, value: string): void {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch (cause) {
    throw new InvalidUrlError(field, value, cause);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new InvalidUrlError(field, value);
  }
}

/**
 * Top-level entry point to the zkAlpha protocol.
 *
 * The constructor validates every user-supplied option synchronously and
 * resolves defaults for `rpcUrl` and `indexerUrl` so callers can rely on
 * those fields being defined after construction.
 *
 * @example
 * const client = new Client({ network: 'mainnet' });
 * const seller = await client.seller('trader_x9');
 */
export class Client {
  readonly network: Network;
  readonly rpcUrl: string;
  readonly indexerUrl: string;

  constructor(opts: ClientOptions) {
    if (!isNetwork(opts.network)) {
      throw new InvalidNetworkError(opts.network, NETWORKS);
    }
    if (opts.rpcUrl !== undefined) {
      assertHttpUrl('rpcUrl', opts.rpcUrl);
    }
    if (opts.indexerUrl !== undefined) {
      assertHttpUrl('indexerUrl', opts.indexerUrl);
    }

    this.network = opts.network;
    this.rpcUrl = opts.rpcUrl ?? DEFAULT_RPC_URL[opts.network];
    this.indexerUrl = opts.indexerUrl ?? DEFAULT_INDEXER_URL[opts.network];
  }

  /**
   * Fetch a verified seller by handle.
   *
   * @throws {InvalidHandleError} If `handle` is not a valid seller handle.
   * @throws {NotImplementedError} Until v0.1.0.
   */
  async seller(handle: SellerHandle): Promise<Seller> {
    if (!isSellerHandle(handle)) {
      throw new InvalidHandleError(handle);
    }
    throw new NotImplementedError('Client.seller');
  }

  /**
   * Re-verify a ZK performance proof against the on-chain verifier.
   *
   * @returns `true` if the proof is valid, `false` otherwise.
   * @throws {InvalidProofIdError} If `proofId` is not a valid proof identifier.
   * @throws {NotImplementedError} Until v0.1.0.
   */
  async verifyProof(proofId: ProofId): Promise<boolean> {
    if (!isProofId(proofId)) {
      throw new InvalidProofIdError(proofId);
    }
    throw new NotImplementedError('Client.verifyProof');
  }

  /**
   * Fetch a single proof's metadata by ID.
   *
   * @throws {InvalidProofIdError} If `proofId` is not a valid proof identifier.
   * @throws {NotImplementedError} Until v0.1.0.
   */
  async proof(proofId: ProofId): Promise<Proof> {
    if (!isProofId(proofId)) {
      throw new InvalidProofIdError(proofId);
    }
    throw new NotImplementedError('Client.proof');
  }
}
