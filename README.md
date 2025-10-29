# StreamJar - Crypto Tipping Platform for Streamers

StreamJar is a decentralized application (dApp) built on Binance Smart Chain that enables streamers to receive crypto tips with ultra-low fees and zero gas costs for viewers.

## Features

- **Zero Gas Fees**: Powered by B402 gasless payments - viewers pay nothing extra
- **Ultra-Low Platform Fees**: Only 1-2% per tip, streamers keep 98-99%
- **Instant Setup**: Create your tip jar in under 2 minutes
- **Stablecoin Support**: Accept USDT, USDC, and USD1 on BSC
- **Real-time Dashboard**: Track earnings and transaction history
- **Micro-tipping**: Support tips as low as $0.01 USD

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Blockchain**: Binance Smart Chain (BSC)
- **Wallet Integration**: RainbowKit, Wagmi, Viem
- **Payments**: B402 gasless payment protocol
- **Styling**: Tailwind CSS
- **Web3**: Ethers.js v6

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MetaMask or compatible Web3 wallet
- BSC testnet BNB for testing (get from [BSC Faucet](https://testnet.binance.org/faucet-smart))

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## How It Works

### For Streamers

1. **Connect Wallet**: Connect your BSC wallet to the dApp
2. **Create Tip Jar**: Set your display name and generate your unique tip jar link
3. **Share Link**: Share your tip jar URL with your audience
4. **Track Earnings**: Monitor tips in real-time on your dashboard

### For Viewers

1. **Visit Tip Jar**: Access the streamer's tip jar link
2. **Enter Amount**: Choose tip amount (minimum $0.01)
3. **Select Token**: Pick your preferred stablecoin (USDT, USDC, USD1)
4. **Send Tip**: Connect wallet and confirm - zero gas fees!

## B402 Gasless Payments

StreamJar uses B402 protocol to eliminate gas fees for viewers:

- Viewers sign an EIP-712 authorization
- B402 facilitator verifies and settles the transaction
- Gas fees are covered by the facilitator
- Streamers receive tips instantly

## Smart Contract Integration

The platform integrates with:
- **USD1 Token**: `0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d`
- **B402 Relayer**: `0xE1C2830d5DDd6B49E9c46EbE03a98Cb44CD8eA5a`
- **BSC Mainnet**: Chain ID 56
- **BSC Testnet**: Chain ID 97

## Fee Structure

- **Platform Fee**: 1-2% per tip
- **Gas Fees**: $0 (covered by B402)
- **Minimum Tip**: $0.01 USD equivalent

## Security

- Non-custodial: Streamers maintain full control of their wallets
- EIP-712 signed authorizations for secure transactions
- Open-source and auditable smart contracts
- BSC's proven security infrastructure

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue on GitHub or contact the development team.

## Roadmap

- [ ] Multi-language support
- [ ] Custom branding options
- [ ] Advanced analytics dashboard
- [ ] Mobile app
- [ ] Integration with streaming platforms
- [ ] NFT rewards for top supporters

---

Built with ❤️ on Binance Smart Chain
