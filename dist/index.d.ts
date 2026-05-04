declare const VERSION = "0.0.0-alpha.0";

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
type Network = 'mainnet' | 'sepolia';
declare const NETWORKS: ReadonlyArray<Network>;
declare function isNetwork(value: unknown): value is Network;
interface ClientOptions {
    /** Which Ethereum network the client targets. */
    network: Network;
    /** Optional Ethereum RPC URL. Defaults to a public RPC for the chosen network. */
    rpcUrl?: string;
    /** Optional indexer GraphQL URL. Defaults to the official indexer endpoint. */
    indexerUrl?: string;
}
type Tier = 'starter' | 'verified' | 'pro';
type SellerHandle = string;
type ProofId = string;
/** Lowercase-hex EVM address. */
type EthereumAddress = `0x${string}`;
declare function isSellerHandle(value: unknown): value is SellerHandle;
declare function isProofId(value: unknown): value is ProofId;
declare function isEthereumAddress(value: unknown): value is EthereumAddress;
interface SellerMetrics {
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
interface Seller {
    handle: SellerHandle;
    tier: Tier;
    /** Latest verified performance metrics. */
    metrics: SellerMetrics;
    /** ID of the most recent ZK performance proof published on-chain. */
    latestProofId: ProofId;
}
interface Proof {
    id: ProofId;
    seller: SellerHandle;
    /** Unix timestamp (seconds) at which the proof was attested on-chain. */
    attestedAt: number;
    /** Verifier contract address that accepted the proof. */
    verifier: EthereumAddress;
}

/**
 * Error hierarchy for the zkAlpha SDK.
 *
 * All errors raised by the SDK extend `ZkAlphaError`, so callers can use a
 * single `instanceof` check to filter SDK-originated failures from unrelated
 * runtime errors. Subclasses preserve enough structured context (received
 * values, field names, original cause) for callers to render useful UX
 * without re-parsing the human-readable message.
 */
declare class ZkAlphaError extends Error {
    readonly name: string;
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
/**
 * Raised when a method is part of the public API but the underlying
 * functionality is not yet implemented in the current pre-alpha build.
 */
declare class NotImplementedError extends ZkAlphaError {
    readonly name = "NotImplementedError";
    constructor(method: string);
}
/**
 * Raised when a value passed where a `Network` was expected does not match
 * any supported network. Callers can read `received` to render a hint.
 */
declare class InvalidNetworkError extends ZkAlphaError {
    readonly name = "InvalidNetworkError";
    readonly received: unknown;
    constructor(received: unknown, validNetworks: ReadonlyArray<string>);
}
/**
 * Raised when a value passed as a `SellerHandle` fails validation
 * (length / character class).
 */
declare class InvalidHandleError extends ZkAlphaError {
    readonly name = "InvalidHandleError";
    readonly received: unknown;
    constructor(received: unknown);
}
/**
 * Raised when a value passed as a `ProofId` fails validation
 * (length / character class).
 */
declare class InvalidProofIdError extends ZkAlphaError {
    readonly name = "InvalidProofIdError";
    readonly received: unknown;
    constructor(received: unknown);
}
/**
 * Raised when a URL passed to the client constructor cannot be parsed or
 * uses an unsupported protocol.
 */
declare class InvalidUrlError extends ZkAlphaError {
    readonly name = "InvalidUrlError";
    readonly field: string;
    readonly received: unknown;
    constructor(field: string, received: unknown, cause?: unknown);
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
declare class Client {
    readonly network: Network;
    readonly rpcUrl: string;
    readonly indexerUrl: string;
    constructor(opts: ClientOptions);
    /**
     * Fetch a verified seller by handle.
     *
     * @throws {InvalidHandleError} If `handle` is not a valid seller handle.
     * @throws {NotImplementedError} Until v0.1.0.
     */
    seller(handle: SellerHandle): Promise<Seller>;
    /**
     * Re-verify a ZK performance proof against the on-chain verifier.
     *
     * @returns `true` if the proof is valid, `false` otherwise.
     * @throws {InvalidProofIdError} If `proofId` is not a valid proof identifier.
     * @throws {NotImplementedError} Until v0.1.0.
     */
    verifyProof(proofId: ProofId): Promise<boolean>;
    /**
     * Fetch a single proof's metadata by ID.
     *
     * @throws {InvalidProofIdError} If `proofId` is not a valid proof identifier.
     * @throws {NotImplementedError} Until v0.1.0.
     */
    proof(proofId: ProofId): Promise<Proof>;
}

export { Client, type ClientOptions, type EthereumAddress, InvalidHandleError, InvalidNetworkError, InvalidProofIdError, InvalidUrlError, NETWORKS, type Network, NotImplementedError, type Proof, type ProofId, type Seller, type SellerHandle, type SellerMetrics, type Tier, VERSION, ZkAlphaError, isEthereumAddress, isNetwork, isProofId, isSellerHandle };
