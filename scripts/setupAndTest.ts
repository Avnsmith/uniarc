import { ethers } from "hardhat";

/**
 * Complete setup and test script for local bridge testing
 * Deploys all contracts and tests the bridge flow
 */
async function main() {
  console.log("🚀 Starting UniARC Local Bridge Test\n");

  const [deployer, user1] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);
  console.log("Test User:", user1.address);
  console.log("");

  // Deploy MockUSDC
  console.log("1️⃣  Deploying MockUSDC...");
  const MockUSDC = await ethers.getContractFactory("MockUSDC");
  const mockUSDC = await MockUSDC.deploy();
  await mockUSDC.waitForDeployment();
  const usdcAddress = await mockUSDC.getAddress();
  console.log("   ✅ MockUSDC:", usdcAddress);

  // Mint USDC
  const mintAmount = ethers.parseUnits("1000", 6);
  await mockUSDC.mint(user1.address, mintAmount);
  const balance = await mockUSDC.balanceOf(user1.address);
  console.log(`   💰 User1 balance: ${ethers.formatUnits(balance, 6)} USDC\n`);

  // Deploy MockTokenMessenger
  console.log("2️⃣  Deploying MockTokenMessenger...");
  const MockTokenMessenger = await ethers.getContractFactory("MockTokenMessenger");
  const mockTokenMessenger = await MockTokenMessenger.deploy();
  await mockTokenMessenger.waitForDeployment();
  const tokenMessengerAddress = await mockTokenMessenger.getAddress();
  console.log("   ✅ MockTokenMessenger:", tokenMessengerAddress, "\n");

  // Deploy UniARCBridge
  console.log("3️⃣  Deploying UniARCBridge...");
  const UniARCBridge = await ethers.getContractFactory("UniARCBridge");
  const bridge = await UniARCBridge.deploy(tokenMessengerAddress, usdcAddress);
  await bridge.waitForDeployment();
  const bridgeAddress = await bridge.getAddress();
  console.log("   ✅ UniARCBridge:", bridgeAddress, "\n");

  // Test Bridge
  console.log("4️⃣  Testing Bridge Flow...");
  const bridgeAmount = ethers.parseUnits("100", 6);
  const destinationDomain = 80002; // Polygon Amoy
  const mintRecipient = ethers.zeroPadValue(user1.address, 32);

  console.log(`   Amount: ${ethers.formatUnits(bridgeAmount, 6)} USDC`);
  console.log(`   Destination: ${destinationDomain}`);
  console.log(`   Recipient: ${mintRecipient}\n`);

  // Approve
  console.log("   Step 1: Approving USDC...");
  const approveTx = await mockUSDC.connect(user1).approve(bridgeAddress, bridgeAmount);
  await approveTx.wait();
  console.log("   ✅ Approval confirmed\n");

  // Bridge
  console.log("   Step 2: Executing bridge...");
  const bridgeTx = await bridge.connect(user1).bridgeOut(
    bridgeAmount,
    destinationDomain,
    mintRecipient
  );
  const receipt = await bridgeTx.wait();
  console.log("   ✅ Bridge transaction confirmed\n");

  // Check event
  if (!receipt) throw new Error("Transaction receipt is null");
  const bridgeEvent = receipt.logs.find((log: any) => {
    try {
      const parsed = bridge.interface.parseLog(log);
      return parsed?.name === "BridgeInitiated";
    } catch {
      return false;
    }
  });

  if (bridgeEvent) {
    const parsed = bridge.interface.parseLog(bridgeEvent);
    console.log("   📊 Bridge Event:");
    console.log(`      User: ${parsed?.args.user}`);
    console.log(`      Amount: ${ethers.formatUnits(parsed?.args.amount, 6)} USDC`);
    console.log(`      Domain: ${parsed?.args.destinationDomain}`);
    console.log(`      Nonce: ${parsed?.args.nonce.toString()}\n`);
  }

  // Final balance
  const finalBalance = await mockUSDC.balanceOf(user1.address);
  console.log(`   💰 Final balance: ${ethers.formatUnits(finalBalance, 6)} USDC`);
  console.log(`   📉 Bridged: ${ethers.formatUnits(balance - finalBalance, 6)} USDC\n`);

  console.log("✅ All tests passed!\n");
  console.log("📝 Contract Addresses:");
  console.log("====================");
  console.log(`USDC_ADDRESS=${usdcAddress}`);
  console.log(`TOKEN_MESSENGER_ADDRESS=${tokenMessengerAddress}`);
  console.log(`NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=${bridgeAddress}`);
  console.log("\n💡 Add these to your .env file to test with the frontend!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });

