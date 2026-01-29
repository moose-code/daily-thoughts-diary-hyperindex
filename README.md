# Daily Thoughts Diary HyperIndex Indexer

An Envio HyperIndex indexer for the Daily Thoughts Diary smart contract on Base Sepolia.

This is a boilerplate indexer that indexes all events and saves raw event data. Handler logic can be easily extended for more complex use cases.

## Events Indexed

- **DiaryUpdated** - Tracks diary entry updates with CID (content identifier)
- **OwnershipTransferred** - Tracks ownership changes of the contract
- **PremiumStatusChanged** - Tracks premium status changes for users
- **RewardIssued** - Tracks rewards issued to users

## Quick Start

1. Get a HyperSync API key from https://envio.dev/app/api-tokens
2. Run the indexer:

```bash
pnpm i
pnpm dev
```

Visit http://localhost:8080 to see the GraphQL Playground (password: `testing`).

## Documentation

- [Envio HyperIndex Docs](https://docs.envio.dev)

## Pre-requisites

- [Node.js v22+ (v24 recommended)](https://nodejs.org/en/download/current)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/) or [Podman](https://podman.io/)
