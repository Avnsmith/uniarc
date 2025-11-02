import { ethers } from "hardhat";

/**
 * Deploy contracts for local testing
 * Includes MockUSDC and MockTokenMessenger
 */
async function main() {
  const [deployer, user1, user2] = await ethers.getSigners();

  console.log("Deploying contracts for local testing...");
  console.log("Deployer address:", deployer.address);
  console.log("User1 address:", user1.address);
  console.log("User2 address:", user2.address);

  // Deploy MockUSDC
  console.log("\n1. Deploying MockUSDC...");
  const MockUSDC = await ethers.getContractFactory("MockUSDC");
  const mockUSDC = await MockUSDC.deploy();
  await mockUSDC.waitForDeployment();
  const usdcAddress = await mockUSDC.getAddress();
  console.log("MockUSDC deployed to:", usdcAddress);

  // Mint USDC to user1 for testing
  const mintAmount = ethers.parseUnits("1000", 6); // 1000 USDC
  await mockUSDC.mint(user1.address, mintAmount);
  await mockUSDC.mint(user2.address, mintAmount);
  console.log(`Minted ${ethers.formatUnits(mintAmount, 6)} USDC to user1 and user2`);

  // Deploy MockTokenMessenger
  console.log("\n2. Deploying MockTokenMessenger...");
  const MockTokenMessenger = await ethers.getContractFactory("MockTokenMessenger");
  const mockTokenMessenger = await MockTokenMessenger.deploy();
  await mockTokenMessenger.waitForDeployment();
  const tokenMessengerAddress = await mockTokenMessenger.getAddress();
  console.log("MockTokenMessenger deployed to:", tokenMessengerAddress);

  // Deploy UniARCBridge
  console.log("\n3. Deploying UniARCBridge...");
  const UniARCBridge = await ethers.getContractFactory("UniARCBridge");
  const bridge = await UniARCBridge.deploy(tokenMessengerAddress, usdcAddress);
  await bridge.waitForDeployment();
  const bridgeAddress = await bridge.getAddress();
  console.log("UniARCBridge deployed to:", bridgeAddress);

  console.log("\n✅ Deployment Summary:");
  console.log("====================");
  console.log("MockUSDC:", usdcAddress);
  console.log("MockTokenMessenger:", tokenMessengerAddress);
  console.log("UniARCBridge:", bridgeAddress);
  console.log("\n📝 Add to .env for frontend:");
  console.log(`NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=${bridgeAddress}`);
  console.log(`USDC_ADDRESS=${usdcAddress}`);
  console.log(`TOKEN_MESSENGER_ADDRESS=${tokenMessengerAddress}`);

  // Verify balances
  console.log("\n💰 Balances:");
  const user1Balance = await mockUSDC.balanceOf(user1.address);
  const user2Balance = await mockUSDC.balanceOf(user2.address);
  console.log(`User1 USDC: ${ethers.formatUnits(user1Balance, 6)}`);
  console.log(`User2 USDC: ${ethers.formatUnits(user2Balance, 6)}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });


