import { describe, expect, it } from 'vitest';
import {
  Client,
  InvalidHandleError,
  InvalidNetworkError,
  InvalidProofIdError,
  InvalidUrlError,
  NotImplementedError,
  VERSION,
  ZkAlphaError,
  isEthereumAddress,
  isNetwork,
  isProofId,
  isSellerHandle,
} from './index.js';

describe('@zkalpha/sdk public surface', () => {
  it('exposes a semver-shaped VERSION constant', () => {
    expect(VERSION).toMatch(/^\d+\.\d+\.\d+/);
  });

  it('every SDK error is a ZkAlphaError', () => {
    const errs = [
      new NotImplementedError('Client.seller'),
      new InvalidNetworkError('bitcoin', ['mainnet', 'sepolia']),
      new InvalidHandleError('!!!'),
      new InvalidProofIdError(''),
      new InvalidUrlError('rpcUrl', 'not a url'),
    ];
    for (const err of errs) {
      expect(err).toBeInstanceOf(ZkAlphaError);
      expect(err).toBeInstanceOf(Error);
      expect(err.message.length).toBeGreaterThan(0);
    }
  });

  it('preserves cause chains where supported', () => {
    const inner = new TypeError('underlying');
    const err = new InvalidUrlError('rpcUrl', 'http://[bad', inner);
    expect(err.cause).toBe(inner);
  });
});

describe('type guards', () => {
  it('isNetwork accepts known values, rejects others', () => {
    expect(isNetwork('mainnet')).toBe(true);
    expect(isNetwork('sepolia')).toBe(true);
    expect(isNetwork('bitcoin')).toBe(false);
    expect(isNetwork('')).toBe(false);
    expect(isNetwork(undefined)).toBe(false);
    expect(isNetwork(123)).toBe(false);
  });

  it('isSellerHandle enforces lowercase + length window', () => {
    expect(isSellerHandle('trader_x9')).toBe(true);
    expect(isSellerHandle('a')).toBe(true);
    expect(isSellerHandle('a'.repeat(64))).toBe(true);
    expect(isSellerHandle('a'.repeat(65))).toBe(false);
    expect(isSellerHandle('Trader_X9')).toBe(false); // uppercase
    expect(isSellerHandle('9_starts_with_digit')).toBe(false);
    expect(isSellerHandle('has space')).toBe(false);
    expect(isSellerHandle('')).toBe(false);
    expect(isSellerHandle(null)).toBe(false);
  });

  it('isProofId accepts hex prefix or alphanumeric slug', () => {
    expect(isProofId('proof_1')).toBe(true);
    expect(isProofId('0xdeadbeef')).toBe(true);
    expect(isProofId('A1-b2-c3')).toBe(true);
    expect(isProofId('')).toBe(false);
    expect(isProofId('proof 1')).toBe(false);
    expect(isProofId('a'.repeat(129))).toBe(false);
    expect(isProofId(42)).toBe(false);
  });

  it('isEthereumAddress accepts 20-byte hex', () => {
    expect(isEthereumAddress('0x' + 'a'.repeat(40))).toBe(true);
    expect(isEthereumAddress('0x' + 'A'.repeat(40))).toBe(true);
    expect(isEthereumAddress('0x' + 'a'.repeat(39))).toBe(false);
    expect(isEthereumAddress('0x' + 'a'.repeat(41))).toBe(false);
    expect(isEthereumAddress('a'.repeat(40))).toBe(false); // missing prefix
    expect(isEthereumAddress('0xZZ')).toBe(false);
  });
});

describe('Client construction', () => {
  it('constructs with a valid network and resolves default URLs', () => {
    const client = new Client({ network: 'mainnet' });
    expect(client.network).toBe('mainnet');
    expect(client.rpcUrl).toMatch(/^https:\/\//);
    expect(client.indexerUrl).toMatch(/^https:\/\//);
  });

  it('uses different defaults per network', () => {
    const main = new Client({ network: 'mainnet' });
    const sepo = new Client({ network: 'sepolia' });
    expect(main.rpcUrl).not.toBe(sepo.rpcUrl);
    expect(main.indexerUrl).not.toBe(sepo.indexerUrl);
  });

  it('preserves caller-supplied rpcUrl and indexerUrl', () => {
    const client = new Client({
      network: 'sepolia',
      rpcUrl: 'https://example.test/rpc',
      indexerUrl: 'https://example.test/graphql',
    });
    expect(client.rpcUrl).toBe('https://example.test/rpc');
    expect(client.indexerUrl).toBe('https://example.test/graphql');
  });

  it('rejects an invalid network with InvalidNetworkError', () => {
    expect(
      // @ts-expect-error — runtime guard test
      () => new Client({ network: 'bitcoin' }),
    ).toThrow(InvalidNetworkError);
  });

  it('rejects an unparseable rpcUrl with InvalidUrlError', () => {
    expect(
      () => new Client({ network: 'mainnet', rpcUrl: 'not a url' }),
    ).toThrow(InvalidUrlError);
  });

  it('rejects a non-http(s) rpcUrl protocol', () => {
    expect(
      () => new Client({ network: 'mainnet', rpcUrl: 'ftp://example.test' }),
    ).toThrow(InvalidUrlError);
  });

  it('rejects an invalid indexerUrl with InvalidUrlError', () => {
    expect(
      () =>
        new Client({
          network: 'mainnet',
          indexerUrl: 'javascript:alert(1)',
        }),
    ).toThrow(InvalidUrlError);
  });
});

describe('Client method input validation', () => {
  const client = new Client({ network: 'mainnet' });

  it('seller() rejects bad handles with InvalidHandleError', async () => {
    await expect(client.seller('Has Spaces')).rejects.toBeInstanceOf(
      InvalidHandleError,
    );
    await expect(client.seller('')).rejects.toBeInstanceOf(InvalidHandleError);
  });

  it('seller() reaches NotImplementedError for valid handles', async () => {
    await expect(client.seller('trader_x9')).rejects.toBeInstanceOf(
      NotImplementedError,
    );
  });

  it('verifyProof() rejects bad proof ids with InvalidProofIdError', async () => {
    await expect(client.verifyProof('')).rejects.toBeInstanceOf(
      InvalidProofIdError,
    );
    await expect(client.verifyProof('has space')).rejects.toBeInstanceOf(
      InvalidProofIdError,
    );
  });

  it('verifyProof() reaches NotImplementedError for valid proof ids', async () => {
    await expect(client.verifyProof('proof_1')).rejects.toBeInstanceOf(
      NotImplementedError,
    );
    await expect(client.verifyProof('0xdeadbeef')).rejects.toBeInstanceOf(
      NotImplementedError,
    );
  });

  it('proof() rejects bad ids and reaches NotImplementedError for good ones', async () => {
    await expect(client.proof('')).rejects.toBeInstanceOf(InvalidProofIdError);
    await expect(client.proof('proof_1')).rejects.toBeInstanceOf(
      NotImplementedError,
    );
  });
});
