# 🚀 UniARC - Quick Start

## ✅ Project Setup Complete!

Your UniARC bridge project is now ready with:
- ✅ All dependencies installed
- ✅ Smart contracts compiled
- ✅ Next.js app builds successfully
- ✅ Circle Paymaster integration code included

## 📍 Project Location
```
/Users/vinh/uniarc
```

## 🎯 Next Steps

### 1. Configure Environment Variables

Edit `.env` file and add:

```bash
# Get these from Circle documentation:
# - https://developers.circle.com/stablecoins/docs/cctp-technical-reference
TOKEN_MESSENGER_ADDRESS=0x...
USDC_ADDRESS=0x...

# Get Paymaster addresses from:
# - https://developers.circle.com/paymaster/supported-chains
NEXT_PUBLIC_CIRCLE_PAYMASTER_V08=0x...
NEXT_PUBLIC_CIRCLE_PAYMASTER_ENTRYPOINT_V08=0x...

# Optional: WalletConnect Project ID
# - https://cloud.walletconnect.com
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

### 2. Deploy Smart Contract

```bash
npm run deploy:arc
```

After deployment, add to `.env`:
```bash
NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=0x...your_deployed_address
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📚 Available Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run compile` - Compile smart contracts
- `npm run deploy:arc` - Deploy to Arc Testnet

## 🔗 Key Documentation Files

- `README.md` - Full project documentation
- `SETUP.md` - Detailed setup guide
- `.env` - Environment configuration (create from .env.example)

## ⚡ Circle Paymaster Features

✅ Pay gas fees in USDC
✅ ERC-4337 Account Abstraction ready
✅ Support detection per chain
✅ UI toggle for Paymaster

Note: Full Paymaster integration requires ERC-4337 bundler setup (see SETUP.md)

## 🎉 You're Ready!

Everything is set up. Just configure your `.env` file and you can start bridging USDC!
