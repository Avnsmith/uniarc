# 🧪 UniARC Local Testing Guide

## Quick Start - Test Bridge Locally

### Step 1: Start Hardhat Local Node

Open a terminal and run:

```bash
npm run node
```

This starts a local Hardhat node at `http://127.0.0.1:8545` with 20 test accounts.

### Step 2: Deploy Contracts (in a new terminal)

```bash
npm run deploy:local
```

This will:
- Deploy MockUSDC (for testing)
- Deploy MockTokenMessenger (simulates Circle CCTP)
- Deploy UniARCBridge
- Mint 1000 USDC to test accounts

**Output example:**
```
✅ Deployment Summary:
====================
MockUSDC: 0x5FbDB2315678afecb367f032d93F642f64180aa3
MockTokenMessenger: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
UniARCBridge: 0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
```

### Step 3: Update .env for Frontend

Add the deployed addresses to your `.env`:

```env
NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
USDC_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
TOKEN_MESSENGER_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

### Step 4: Test Bridge Script (Optional)

Test the bridge from command line:

```bash
# Set addresses first
export BRIDGE_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
export USDC_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3

# Run test
npm run test:bridge
```

### Step 5: Start Frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔗 Connect Wallet to Local Node

### MetaMask Setup

1. Open MetaMask
2. Click Network dropdown → Add Network
3. Add Hardhat Localhost:
   - Network Name: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `1337`
   - Currency Symbol: `ETH`

4. Import test account:
   - In Hardhat node terminal, copy a private key
   - In MetaMask: Settings → Import Account → paste private key

**Test Account (from Hardhat default):**
```
Address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

### Using the Bridge

1. **Connect Wallet** - MetaMask should auto-detect local network
2. **Check Balance** - You should see 1000 USDC (minted during deployment)
3. **Bridge Out**:
   - Select "Bridge Out"
   - Choose destination (Polygon/Ethereum)
   - Enter amount (e.g., 100 USDC)
   - Click "Bridge"
   - Approve USDC in MetaMask
   - Confirm bridge transaction

## 📊 Real USDC Addresses

When testing on real testnets, use official USDC addresses from [Circle's documentation](https://developers.circle.com/stablecoins/usdc-contract-addresses):

- **Ethereum Sepolia**: `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`
- **Polygon Amoy**: `0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582`

These are already configured in `lib/paymasterService.ts`.

## 🐛 Troubleshooting

### "Contract not deployed"
- Make sure Hardhat node is running
- Run `npm run deploy:local` again

### "Insufficient balance"
- Check if test account has USDC
- Run deployment again to mint more

### "Network mismatch"
- Make sure MetaMask is connected to Hardhat Local (Chain ID 1337)
- Reset MetaMask account if needed

### "Transaction reverted"
- Check console for error details
- Verify contract addresses in .env
- Make sure you approved USDC before bridging

## 🎯 Next Steps

After local testing works:

1. **Deploy to Arc Testnet**: `npm run deploy:arc`
2. **Update .env** with real contract addresses
3. **Test on testnet** with real USDC
4. **Integrate Circle Paymaster** for USDC gas payments

## 📚 Related Files

- `scripts/deployLocal.ts` - Local deployment script
- `scripts/testBridge.ts` - Bridge test script
- `contracts/MockUSDC.sol` - Test USDC token
- `contracts/MockTokenMessenger.sol` - Test TokenMessenger


