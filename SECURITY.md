# Security Policy

## Reporting a vulnerability

**Do not open a public issue, PR, or discussion** for a security vulnerability in this SDK or in the zkAlpha protocol.

Instead, report via one of:

1. **Preferred:** Immunefi — _link will be added at program launch_
2. **Email:** `security@zkalpha.app` (subject line `[SECURITY]`)

For sensitive reports, encrypt with our PGP key (fingerprint published in [zkalpha/bug-bounty](https://github.com/zkalpha/bug-bounty)).

## Scope

This repository ships an SDK that talks to the zkAlpha protocol. In-scope vulnerabilities include:

- Misuse of cryptographic primitives in the SDK that could allow proof forgery, signal tampering, or identity confusion.
- Supply-chain risks introduced by this package's dependencies.
- Any SDK behavior that could exfiltrate user keys, signing material, or private signal payloads.

Out-of-scope here, but in-scope at [zkalpha/bug-bounty](https://github.com/zkalpha/bug-bounty):

- Smart-contract findings.
- ZK circuit soundness or completeness issues.
- Indexer / API-side vulnerabilities.

## Response SLA

| Step              | Target                                          |
|-------------------|-------------------------------------------------|
| Acknowledgement   | Within 24 hours                                 |
| Triage decision   | Within 72 hours                                 |
| Fix timeline      | Communicated within 7 days of triage            |
| Public disclosure | Coordinated with reporter after fix deploy      |

## Safe harbor

We commit to not pursuing legal action against researchers who follow the policy in [zkalpha/bug-bounty](https://github.com/zkalpha/bug-bounty).
