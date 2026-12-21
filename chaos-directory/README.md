# Chaos Directory — federated discovery module

**Status:** YELLOW | PREPARATION ONLY  
**Implementation:** minimal TypeScript search core  
**Verification:** tests authored; repository CI result pending  
**Live sources:** none connected

## Purpose

Chaos Directory is a discovery and connection layer over independently maintained sources. It is not a universal database and does not claim ownership of the resources it describes.

> Universal discovery. Distributed ownership. Independent sources. Traceable relationships. Bounded authority.

## What exists

The initial implementation lives in `src/directory/`:

- `contracts.ts`: source, query, record and result contracts.
- `federated-search.ts`: parallel provider search, basic record validation, source-attributed aggregation, and visible partial failures.
- `index.ts`: module exports.

The core is dependency-free and has no network client, database, crawler, authentication system, or external side effects. A source adapter supplies its own search function. The core returns references to original records.

## Non-claims and boundaries

- Indexed does not mean verified.
- Referenced does not mean endorsed.
- Accessible does not mean redistributable.
- A source response does not establish completeness or truth.
- Similar titles across sources are not automatically merged into one identity.
- Provider failure is preserved, not silently treated as an empty successful search.
- The Directory does not approve, authorize, publish, purchase, or execute anything.

No live source is configured. A provider must not be connected until its identity, access method, terms, license, attribution, rate limits, privacy implications, redistribution limits, freshness and correction path have been reviewed.

## Current limits

This first slice is intentionally small. It does not yet implement a user interface, persistent index, cross-source entity resolution, geographic search, ranking, authentication, moderation, or live connectors. Those are not assumed to be necessary.

The result limit is applied after provider aggregation. Source-specific pagination, timeouts, cancellation and ranking remain open.

## Test

Run:

```sh
npm test -- --runInBand --coverage=false
npm run typecheck
```

The tests use synthetic providers only. Passing them would establish behavior of this local module against those fixtures, not live-source quality, licensing compliance, security, or production readiness.

## Governing boundary

CAN ⊬ MAY.  
Freeze the evidence. Never freeze the search.
