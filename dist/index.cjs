'use strict';

// src/version.ts
var VERSION = "0.0.0-alpha.0";

// src/types.ts
var NETWORKS = ["mainnet", "sepolia"];
function isNetwork(value) {
  return value === "mainnet" || value === "sepolia";
}
var HANDLE_PATTERN = /^[a-z][a-z0-9_-]{0,63}$/;
function isSellerHandle(value) {
  return typeof value === "string" && HANDLE_PATTERN.test(value);
}
var PROOF_ID_HEX = /^0x[0-9a-fA-F]{1,128}$/;
var PROOF_ID_SLUG = /^[A-Za-z0-9_-]{1,128}$/;
function isProofId(value) {
  return typeof value === "string" && (PROOF_ID_HEX.test(value) || PROOF_ID_SLUG.test(value));
}
var ADDRESS_PATTERN = /^0x[0-9a-fA-F]{40}$/;
function isEthereumAddress(value) {
  return typeof value === "string" && ADDRESS_PATTERN.test(value);
}

// src/errors.ts
var ZkAlphaError = class extends Error {
  name = "ZkAlphaError";
  constructor(message, options) {
    super(message, options);
  }
};
var NotImplementedError = class extends ZkAlphaError {
  name = "NotImplementedError";
  constructor(method) {
    super(
      `${method} is not yet implemented in @zkalpha/sdk@pre-alpha. Track progress at https://github.com/zkalpha/sdk-ts/issues.`
    );
  }
};
var InvalidNetworkError = class extends ZkAlphaError {
  name = "InvalidNetworkError";
  received;
  constructor(received, validNetworks) {
    super(
      `Invalid network: ${stringify(received)}. Expected one of: ${validNetworks.join(", ")}.`
    );
    this.received = received;
  }
};
var InvalidHandleError = class extends ZkAlphaError {
  name = "InvalidHandleError";
  received;
  constructor(received) {
    super(
      `Invalid seller handle: ${stringify(received)}. Expected 1\u201364 characters, starting with a lowercase letter, containing only [a-z0-9_-].`
    );
    this.received = received;
  }
};
var InvalidProofIdError = class extends ZkAlphaError {
  name = "InvalidProofIdError";
  received;
  constructor(received) {
    super(
      `Invalid proof id: ${stringify(received)}. Expected 1\u2013128 characters of [A-Za-z0-9_-], or a 0x-prefixed hex string.`
    );
    this.received = received;
  }
};
var InvalidUrlError = class extends ZkAlphaError {
  name = "InvalidUrlError";
  field;
  received;
  constructor(field, received, cause) {
    super(
      `Invalid ${field}: ${stringify(received)}. Expected an http(s) URL.`,
      cause === void 0 ? void 0 : { cause }
    );
    this.field = field;
    this.received = received;
  }
};
function stringify(value) {
  if (typeof value === "string") return JSON.stringify(value);
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}

// src/client.ts
var DEFAULT_RPC_URL = {
  mainnet: "https://ethereum-rpc.publicnode.com",
  sepolia: "https://ethereum-sepolia-rpc.publicnode.com"
};
var DEFAULT_INDEXER_URL = {
  mainnet: "https://api.zkalpha.io/graphql",
  sepolia: "https://api.sepolia.zkalpha.io/graphql"
};
function assertHttpUrl(field, value) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch (cause) {
    throw new InvalidUrlError(field, value, cause);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new InvalidUrlError(field, value);
  }
}
var Client = class {
  network;
  rpcUrl;
  indexerUrl;
  constructor(opts) {
    if (!isNetwork(opts.network)) {
      throw new InvalidNetworkError(opts.network, NETWORKS);
    }
    if (opts.rpcUrl !== void 0) {
      assertHttpUrl("rpcUrl", opts.rpcUrl);
    }
    if (opts.indexerUrl !== void 0) {
      assertHttpUrl("indexerUrl", opts.indexerUrl);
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
  async seller(handle) {
    if (!isSellerHandle(handle)) {
      throw new InvalidHandleError(handle);
    }
    throw new NotImplementedError("Client.seller");
  }
  /**
   * Re-verify a ZK performance proof against the on-chain verifier.
   *
   * @returns `true` if the proof is valid, `false` otherwise.
   * @throws {InvalidProofIdError} If `proofId` is not a valid proof identifier.
   * @throws {NotImplementedError} Until v0.1.0.
   */
  async verifyProof(proofId) {
    if (!isProofId(proofId)) {
      throw new InvalidProofIdError(proofId);
    }
    throw new NotImplementedError("Client.verifyProof");
  }
  /**
   * Fetch a single proof's metadata by ID.
   *
   * @throws {InvalidProofIdError} If `proofId` is not a valid proof identifier.
   * @throws {NotImplementedError} Until v0.1.0.
   */
  async proof(proofId) {
    if (!isProofId(proofId)) {
      throw new InvalidProofIdError(proofId);
    }
    throw new NotImplementedError("Client.proof");
  }
};

exports.Client = Client;
exports.InvalidHandleError = InvalidHandleError;
exports.InvalidNetworkError = InvalidNetworkError;
exports.InvalidProofIdError = InvalidProofIdError;
exports.InvalidUrlError = InvalidUrlError;
exports.NETWORKS = NETWORKS;
exports.NotImplementedError = NotImplementedError;
exports.VERSION = VERSION;
exports.ZkAlphaError = ZkAlphaError;
exports.isEthereumAddress = isEthereumAddress;
exports.isNetwork = isNetwork;
exports.isProofId = isProofId;
exports.isSellerHandle = isSellerHandle;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map