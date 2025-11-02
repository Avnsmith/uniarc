# UniARC 🌉

**Universal bridge into ARC** — One portal. Many chains. Move USDC like it should be.

UniARC is a bridge interface that enables seamless USDC transfers between Arc Testnet and other chains (Polygon, Ethereum) using Circle Bridge Kit. Enhanced with **Circle Paymaster** integration, allowing users to pay gas fees in USDC instead of native tokens.

## ✨ Features

- 🔄 **Bridge USDC** between Arc Testnet ↔ Polygon Amoy / Ethereum Sepolia
- 💳 **Pay Gas in USDC** using Circle Paymaster (ERC-4337)
- 🔌 **Wallet Connect** support (MetaMask, WalletConnect)
- 🎨 **Dark Mode UI** with ARC brand styling
- ⚡ **Fast & Clean** architecture

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Web3**: Wagmi, Viem
- **Account Abstraction**: ERC-4337 (Circle Paymaster)
- **Smart Contracts**: Hardhat, Solidity
- **Bridge**: Circle Bridge Kit (CCTP)

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- A wallet with testnet funds
- [WalletConnect Project ID](https://cloud.walletconnect.com) (optional)

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

Required environment variables:

```env
# Wallet (for deployment)
PRIVATE_KEY=your_private_key_here

# Network RPC URLs
ARC_TESTNET_RPC_URL=https://rpc-testnet.arc.network
POLYGON_AMOY_RPC_URL=https://rpc-amoy.polygon.technology
SEPOLIA_RPC_URL=https://rpc.sepolia.org

# Circle Bridge Kit Contract Addresses
TOKEN_MESSENGER_ADDRESS=0x...  # Arc Testnet TokenMessenger address
USDC_ADDRESS=0x...             # Arc Testnet USDC address

# Circle Paymaster Addresses (ERC-4337 v0.8)
# Get from: https://developers.circle.com/paymaster
NEXT_PUBLIC_CIRCLE_PAYMASTER_ENTRYPOINT_V08=0x...
NEXT_PUBLIC_CIRCLE_PAYMASTER_V08=0x...

# Web3Modal (optional)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# Bridge Contract (after deployment)
NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=0x...
```

### 3. Get Circle Contract Addresses

**Circle Bridge Kit addresses:**
- Visit [Circle CCTP Documentation](https://developers.circle.com/stablecoins/docs/cctp-technical-reference) for contract addresses
- Update `TOKEN_MESSENGER_ADDRESS` and `USDC_ADDRESS` in `.env`

**Circle Paymaster addresses:**
- Visit [Circle Paymaster Documentation](https://developers.circle.com/paymaster)
- EntryPoint v0.8 is supported on: Arbitrum, Avalanche, Base, Ethereum, Optimism, Polygon, Unichain
- Get Paymaster addresses for your target chains

### 4. Deploy Smart Contract

```bash
npm run compile
npm run deploy:arc
```

Update `NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS` in `.env` with the deployed address.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔧 Circle Paymaster Integration

UniARC integrates with [Circle Paymaster](https://developers.circle.com/paymaster) to allow users to pay gas fees in USDC.

### How It Works

1. **ERC-4337 Account Abstraction**: Uses standard ERC-4337 UserOperations
2. **Paymaster Sponsorship**: Circle Paymaster covers gas fees
3. **USDC Payment**: Fees are deducted from user's USDC balance
4. **10% Surcharge**: Applied on Arbitrum and Base (0% on other chains)

### Implementation Notes

- Full Paymaster integration requires:
  - ERC-4337 bundler connection
  - UserOperation construction
  - Paymaster signature generation
- Current implementation includes the foundation; complete integration needs bundler setup

### Supported Chains

Circle Paymaster v0.8 supports:
- ✅ Arbitrum
- ✅ Avalanche
- ✅ Base
- ✅ Ethereum
- ✅ Optimism
- ✅ Polygon
- ✅ Unichain

## 📁 Project Structure

```
uniarc/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── BridgeForm.tsx    # Bridge input form
│   ├── BridgeInterface.tsx
│   ├── BridgeStatus.tsx   # Transaction status
│   ├── PaymasterToggle.tsx # Paymaster enable/disable
│   └── WalletConnect.tsx  # Wallet connection UI
├── contracts/            # Smart contracts
│   └── UniARCBridge.sol  # Bridge wrapper contract
├── lib/                  # Utilities
│   ├── bridgeService.ts  # Bridge operations
│   ├── paymasterService.ts # Circle Paymaster integration
│   └── constants.ts      # ABIs and constants
├── providers/            # React providers
│   └── WagmiProvider.tsx # Wagmi configuration
└── scripts/              # Deployment scripts
    └── deploy.ts         # Contract deployment
```

## 🔄 User Flow

### Bridge Out (Arc → Polygon/Ethereum)

1. Connect wallet on Arc Testnet
2. Enable Circle Paymaster (optional, for USDC gas)
3. Enter amount and select destination
4. Approve USDC (if needed)
5. Execute bridge transaction
6. Wait for Circle relayer confirmation
7. USDC minted on destination chain

### Bridge In (Polygon/Ethereum → Arc)

Similar flow, but initiate from source chain using Circle Bridge Kit SDK.

## 🧪 Testing

```bash
npm test
```

## 📚 Documentation

- [Circle Bridge Kit](https://developers.circle.com/stablecoins)
- [Circle Paymaster](https://developers.circle.com/paymaster)
- [ERC-4337 Standard](https://eips.ethereum.org/EIPS/eip-4337)

## ⚠️ Important Notes

1. **Domain IDs**: Update Circle CCTP domain IDs in `lib/bridgeService.ts` and `contracts/UniARCBridge.sol`
2. **Contract Addresses**: Get actual TokenMessenger and USDC addresses from Circle docs
3. **Paymaster Addresses**: Update Paymaster addresses per chain in `lib/paymasterService.ts`
4. **Testnet Only**: Currently configured for testnets

## 🎯 Roadmap

- [ ] Full ERC-4337 bundler integration
- [ ] Complete Paymaster UserOperation flow
- [ ] Bridge In implementation with SDK
- [ ] Attestation polling and status tracking
- [ ] Multi-chain Paymaster support
- [ ] Production mainnet deployment

## 📄 License

MIT

## 🙏 Credits

Built with:
- [Circle Bridge Kit](https://developers.circle.com/stablecoins)
- [Circle Paymaster](https://developers.circle.com/paymaster)
- [Wagmi](https://wagmi.sh)
- [Viem](https://viem.sh)

---

**One portal. Many chains. Move USDC like it should be.** ✨


