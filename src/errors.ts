/**
 * Error hierarchy for the zkAlpha SDK.
 *
 * All errors raised by the SDK extend `ZkAlphaError`, so callers can use a
 * single `instanceof` check to filter SDK-originated failures from unrelated
 * runtime errors. Subclasses preserve enough structured context (received
 * values, field names, original cause) for callers to render useful UX
 * without re-parsing the human-readable message.
 */

export class ZkAlphaError extends Error {
  readonly name: string = 'ZkAlphaError';

  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
  }
}

/**
 * Raised when a method is part of the public API but the underlying
 * functionality is not yet implemented in the current pre-alpha build.
 */
export class NotImplementedError extends ZkAlphaError {
  override readonly name = 'NotImplementedError';

  constructor(method: string) {
    super(
      `${method} is not yet implemented in @zkalpha/sdk@pre-alpha. ` +
        `Track progress at https://github.com/zkalpha/sdk-ts/issues.`,
    );
  }
}

/**
 * Raised when a value passed where a `Network` was expected does not match
 * any supported network. Callers can read `received` to render a hint.
 */
export class InvalidNetworkError extends ZkAlphaError {
  override readonly name = 'InvalidNetworkError';
  readonly received: unknown;

  constructor(received: unknown, validNetworks: ReadonlyArray<string>) {
    super(
      `Invalid network: ${stringify(received)}. ` +
        `Expected one of: ${validNetworks.join(', ')}.`,
    );
    this.received = received;
  }
}

/**
 * Raised when a value passed as a `SellerHandle` fails validation
 * (length / character class).
 */
export class InvalidHandleError extends ZkAlphaError {
  override readonly name = 'InvalidHandleError';
  readonly received: unknown;

  constructor(received: unknown) {
    super(
      `Invalid seller handle: ${stringify(received)}. ` +
        `Expected 1–64 characters, starting with a lowercase letter, ` +
        `containing only [a-z0-9_-].`,
    );
    this.received = received;
  }
}

/**
 * Raised when a value passed as a `ProofId` fails validation
 * (length / character class).
 */
export class InvalidProofIdError extends ZkAlphaError {
  override readonly name = 'InvalidProofIdError';
  readonly received: unknown;

  constructor(received: unknown) {
    super(
      `Invalid proof id: ${stringify(received)}. ` +
        `Expected 1–128 characters of [A-Za-z0-9_-], or a 0x-prefixed hex string.`,
    );
    this.received = received;
  }
}

/**
 * Raised when a URL passed to the client constructor cannot be parsed or
 * uses an unsupported protocol.
 */
export class InvalidUrlError extends ZkAlphaError {
  override readonly name = 'InvalidUrlError';
  readonly field: string;
  readonly received: unknown;

  constructor(field: string, received: unknown, cause?: unknown) {
    super(
      `Invalid ${field}: ${stringify(received)}. Expected an http(s) URL.`,
      cause === undefined ? undefined : { cause },
    );
    this.field = field;
    this.received = received;
  }
}

function stringify(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value);
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}
