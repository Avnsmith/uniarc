# 🧪 Local Bridge Testing - Quick Guide

## ✅ Setup Complete!

All contracts are compiled and ready. Here's how to test the bridge:

## Option 1: Use Hardhat Console (Recommended)

```bash
# Start Hardhat console with local network
npx hardhat console

# Then paste these commands:
```

```javascript
// Get signers
const [deployer, user] = await ethers.getSigners();
console.log("Deployer:", deployer.address);
console.log("User:", user.address);

// Deploy MockUSDC
const MockUSDC = await ethers.getContractFactory("MockUSDC");
const usdc = await MockUSDC.deploy();
await usdc.waitForDeployment();
const usdcAddr = await usdc.getAddress();
console.log("USDC:", usdcAddr);

// Mint to user
await usdc.mint(user.address, ethers.parseUnits("1000", 6));
console.log("Balance:", ethers.formatUnits(await usdc.balanceOf(user.address), 6));

// Deploy MockTokenMessenger
const MockTM = await ethers.getContractFactory("MockTokenMessenger");
const tm = await MockTM.deploy();
await tm.waitForDeployment();
const tmAddr = await tm.getAddress();
console.log("TokenMessenger:", tmAddr);

// Deploy Bridge
const Bridge = await ethers.getContractFactory("UniARCBridge");
const bridge = await Bridge.deploy(tmAddr, usdcAddr);
await bridge.waitForDeployment();
const bridgeAddr = await bridge.getAddress();
console.log("Bridge:", bridgeAddr);

// Test Bridge
const amount = ethers.parseUnits("100", 6);
const recipient = ethers.zeroPadValue(user.address, 32);

// Approve
await usdc.connect(user).approve(bridgeAddr, amount);
console.log("Approved");

// Bridge
const tx = await bridge.connect(user).bridgeOut(amount, 80002, recipient);
const receipt = await tx.wait();
console.log("Bridged! Tx:", receipt.hash);

// Check balance
const final = await usdc.balanceOf(user.address);
console.log("Final balance:", ethers.formatUnits(final, 6));
```

## Option 2: Use Frontend with Local Node

### Step 1: Start Hardhat Node

```bash
npm run node
# Keep this terminal open
```

### Step 2: In Another Terminal - Deploy Contracts

Run the commands from Option 1 in Hardhat console, then copy the addresses.

### Step 3: Update .env

Add the deployed addresses:
```env
NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=0x...
USDC_ADDRESS=0x...
```

### Step 4: Start Frontend

```bash
npm run dev
```

### Step 5: Connect MetaMask

1. Add Hardhat Local network:
   - Network: `Hardhat Local`
   - RPC: `http://127.0.0.1:8545`
   - Chain ID: `1337`

2. Import test account from Hardhat node output (first account private key)

3. Connect wallet in frontend

4. Test bridge!

## 📋 Contract Addresses Reference

After deployment, you'll get:
- `USDC_ADDRESS` - Mock USDC token
- `TOKEN_MESSENGER_ADDRESS` - Mock TokenMessenger  
- `BRIDGE_CONTRACT_ADDRESS` - UniARCBridge

## 🔍 Real USDC Addresses (for testnets)

From [Circle Documentation](https://developers.circle.com/stablecoins/usdc-contract-addresses):

- **Ethereum Sepolia**: `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`
- **Polygon Amoy**: `0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582`

These are configured in `lib/paymasterService.ts`.

## ✅ Testing Checklist

- [ ] Contracts compiled
- [ ] Hardhat node running (for frontend testing)
- [ ] Contracts deployed
- [ ] .env configured with addresses
- [ ] MetaMask connected to local network
- [ ] USDC balance visible
- [ ] Bridge transaction succeeds

## 🐛 Common Issues

**"Cannot connect to network"**
- Make sure Hardhat node is running on port 8545

**"Insufficient balance"**
- Mint USDC to your test account using `usdc.mint(address, amount)`

**"Transaction reverted"**
- Check that you approved USDC before bridging
- Verify contract addresses in .env

**"TypeScript errors"**
- This is normal - use Hardhat console (JavaScript) for testing


