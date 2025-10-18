# Base Task App

A responsive frontend application that connects to the Base blockchain, built with Next.js and OnchainKit.

## Features

- 🔗 **Wallet Connection**: Connect your wallet to interact with Base blockchain
- 💰 **Multi-Network Balance Display**: View your ETH balance across Base mainnet and Sepolia networks
- 🌐 **Network Detection**: Automatically detect and display current network
- 🎨 **Modern UI**: Clean and responsive design with Tailwind CSS
- ⚡ **Fast Development**: Built with Next.js 15 and React 19

## What You'll Build

This application demonstrates:
- How to connect a wallet to Base blockchain
- How to display ETH balance from connected wallet across multiple networks
- How to fetch balances for both Base mainnet and Sepolia testnet
- How to create a responsive frontend for onchain applications

## Getting Started

### Prerequisites

- Node.js v18+
- A crypto wallet (MetaMask, Coinbase Wallet, etc.)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Usage

1. **Connect Wallet**: Click the "Connect Wallet" button in the top-right corner
2. **View Balances**: Once connected, you'll see your ETH balances for:
   - Current network (whichever network you're connected to)
   - Base Mainnet
   - Base Sepolia Testnet
3. **Switch Networks**: Use your wallet to switch between networks and see updated balances
4. **Disconnect**: Use the disconnect button to disconnect your wallet

## Technology Stack

- **Next.js 15**: React framework with App Router
- **OnchainKit**: Coinbase's toolkit for onchain applications
- **Wagmi**: React hooks for Ethereum
- **Viem**: TypeScript interface for Ethereum
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe JavaScript

## Base Network

This application is configured to work with the Base network:
- **Mainnet**: Base mainnet for production
- **Testnet**: Base Sepolia for testing

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# OnchainKit API Key (optional)
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here

# Project name
NEXT_PUBLIC_PROJECT_NAME=Base Task App
```

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Learn More

- [Base Documentation](https://docs.base.org/)
- [OnchainKit Documentation](https://docs.base.org/onchainkit/)
- [Wagmi Documentation](https://wagmi.sh/)
- [Next.js Documentation](https://nextjs.org/docs)

## License

This project is licensed under the MIT License.