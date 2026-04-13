# PulsarStream

A high-precision, continuous payment protocol built on Stellar. PulsarStream enables real-time streaming payments with sub-second granularity, allowing for innovative use cases like pay-per-use services, continuous subscriptions, and micro-transactions.

## Overview

PulsarStream leverages the Stellar network and Soroban smart contracts to create a robust streaming payment infrastructure. The protocol allows users to:

- Create payment streams with customizable rates and durations
- Withdraw funds in real-time as they accumulate
- Monitor streaming activity through an intuitive dashboard
- Build applications on top of continuous payment flows

## Architecture

- **Smart Contracts**: Soroban contracts on Stellar for secure, decentralized streaming logic
- **Dashboard**: Next.js frontend for wallet connection and stream management
- **Monorepo**: Turborepo for efficient development and build processes

## Tech Stack

- **Backend**: Rust, Soroban SDK
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Blockchain**: Stellar Network
- **Package Manager**: pnpm with Workspaces
- **Build System**: Turborepo
- **Wallet Integration**: Stellar Freighter API

## Quick Start

### Prerequisites

- Node.js 18+ 
- Rust 1.70+
- pnpm package manager
- Stellar CLI for contract deployment

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd pulsar-stream

# Install dependencies for all packages
pnpm install
```

### Development

1. **Start the frontend dashboard:**
```bash
pnpm dev
```

2. **Build the smart contract:**
```bash
pnpm build:contract
```

3. **Run contract tests:**
```bash
pnpm test:contract
```

### Building Everything

Build the entire project (contracts + frontend) with a single command:

```bash
pnpm build
```

This will:
- Compile the Soroban smart contract to Wasm
- Build the Next.js dashboard application
- Optimize the contract for deployment

## Project Structure

```
pulsar-stream/
 apps/
   dashboard/           # Next.js frontend application
 contracts/
   streaming/           # Soroban smart contract
 packages/
   shared/              # Shared TypeScript configuration
```

## Smart Contract

The streaming contract (`contracts/streaming`) provides core functionality:

- **create_stream**: Initialize a new payment stream with rate and duration
- **withdraw_from_stream**: Withdraw available funds from active streams
- **get_stream_balance**: Calculate available balance based on elapsed time

### Contract Development

```bash
# Build contract to Wasm
cd contracts/streaming
cargo build --target wasm32-unknown-unknown --release

# Optimize for deployment
soroban contract optimize --wasm target/wasm32-unknown-unknown/release/streaming.wasm

# Run tests
cargo test
```

## Frontend Dashboard

The dashboard (`apps/dashboard`) provides:

- Wallet connection via Freighter
- Real-time stream monitoring
- Stream creation and management
- Payment history and analytics

### Frontend Development

```bash
# Navigate to dashboard
cd apps/dashboard

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## Deployment

### Smart Contract Deployment

```bash
# Deploy to standalone network
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/streaming.wasm --network standalone

# Deploy to testnet
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/streaming.wasm --network testnet
```

### Frontend Deployment

The dashboard can be deployed to any platform supporting Next.js:

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Resources

- [Stellar Documentation](https://developers.stellar.org/)
- [Soroban Documentation](https://soroban.stellar.org/)
- [Freighter Wallet](https://www.freighter.app/)
- [Next.js Documentation](https://nextjs.org/docs)
