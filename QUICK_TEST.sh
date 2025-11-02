#!/bin/bash
# Quick test script for UniARC bridge

echo "🚀 UniARC Bridge - Quick Test"
echo "=============================="
echo ""
echo "Starting Hardhat console..."
echo ""
echo "Paste these commands into the console:"
echo ""
cat << 'SCRIPT'
// Get accounts
const [deployer, user] = await ethers.getSigners();

// Deploy USDC
const USDC = await ethers.getContractFactory("MockUSDC");
const usdc = await USDC.deploy();
await usdc.waitForDeployment();
const usdcAddr = await usdc.getAddress();

// Mint to user
await usdc.mint(user.address, ethers.parseUnits("1000", 6));

// Deploy TokenMessenger
const TM = await ethers.getContractFactory("MockTokenMessenger");
const tm = await TM.deploy();
await tm.waitForDeployment();
const tmAddr = await tm.getAddress();

// Deploy Bridge
const Bridge = await ethers.getContractFactory("UniARCBridge");
const bridge = await Bridge.deploy(tmAddr, usdcAddr);
await bridge.waitForDeployment();
const bridgeAddr = await bridge.getAddress();

console.log("\n✅ Deployed!");
console.log("USDC:", usdcAddr);
console.log("TokenMessenger:", tmAddr);
console.log("Bridge:", bridgeAddr);
console.log("\n💰 User balance:", ethers.formatUnits(await usdc.balanceOf(user.address), 6), "USDC");

// Test bridge
const amount = ethers.parseUnits("100", 6);
const recipient = ethers.zeroPadValue(user.address, 32);
await usdc.connect(user).approve(bridgeAddr, amount);
const tx = await bridge.connect(user).bridgeOut(amount, 80002, recipient);
await tx.wait();
console.log("✅ Bridge successful! Tx:", tx.hash);
console.log("💰 Final balance:", ethers.formatUnits(await usdc.balanceOf(user.address), 6), "USDC");
SCRIPT

echo ""
echo "Or run: npx hardhat console"
echo ""
