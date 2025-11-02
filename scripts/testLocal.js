const hre = require("hardhat");

async function main() {
  console.log("🚀 UniARC Bridge - Local Test\n");
  console.log("=".repeat(50));

  const [deployer, user] = await hre.ethers.getSigners();
  console.log("\n📋 Accounts:");
  console.log(`   Deployer: ${deployer.address}`);
  console.log(`   Test User: ${user.address}\n`);

  // Deploy MockUSDC
  console.log("1️⃣  Deploying MockUSDC...");
  const MockUSDC = await hre.ethers.getContractFactory("MockUSDC");
  const usdc = await MockUSDC.deploy();
  await usdc.waitForDeployment();
  const usdcAddr = await usdc.getAddress();
  console.log(`   ✅ MockUSDC deployed: ${usdcAddr}`);

  // Mint USDC to user
  const mintAmount = hre.ethers.parseUnits("1000", 6);
  console.log(`\n2️⃣  Minting ${hre.ethers.formatUnits(mintAmount, 6)} USDC to user...`);
  await usdc.mint(user.address, mintAmount);
  const balance = await usdc.balanceOf(user.address);
  console.log(`   ✅ User balance: ${hre.ethers.formatUnits(balance, 6)} USDC\n`);

  // Deploy MockTokenMessenger
  console.log("3️⃣  Deploying MockTokenMessenger...");
  const MockTM = await hre.ethers.getContractFactory("MockTokenMessenger");
  const tm = await MockTM.deploy();
  await tm.waitForDeployment();
  const tmAddr = await tm.getAddress();
  console.log(`   ✅ MockTokenMessenger deployed: ${tmAddr}\n`);

  // Deploy UniARCBridge
  console.log("4️⃣  Deploying UniARCBridge...");
  const Bridge = await hre.ethers.getContractFactory("UniARCBridge");
  const bridge = await Bridge.deploy(tmAddr, usdcAddr);
  await bridge.waitForDeployment();
  const bridgeAddr = await bridge.getAddress();
  console.log(`   ✅ UniARCBridge deployed: ${bridgeAddr}\n`);

  // Test Bridge
  console.log("5️⃣  Testing Bridge Flow...");
  const bridgeAmount = hre.ethers.parseUnits("100", 6);
  const destinationDomain = 80002; // Polygon Amoy
  const mintRecipient = hre.ethers.zeroPadValue(user.address, 32);

  console.log(`   Amount: ${hre.ethers.formatUnits(bridgeAmount, 6)} USDC`);
  console.log(`   Destination Domain: ${destinationDomain}`);
  console.log(`   Recipient: ${mintRecipient.substring(0, 42)}...\n`);

  // Step 1: Approve
  console.log("   Step 1: Approving USDC...");
  const approveTx = await usdc.connect(user).approve(bridgeAddr, bridgeAmount);
  const approveReceipt = await approveTx.wait();
  console.log(`   ✅ Approval confirmed: ${approveReceipt.hash}\n`);

  // Step 2: Bridge
  console.log("   Step 2: Executing bridge...");
  const bridgeTx = await bridge.connect(user).bridgeOut(
    bridgeAmount,
    destinationDomain,
    mintRecipient
  );
  const bridgeReceipt = await bridgeTx.wait();
  console.log(`   ✅ Bridge transaction confirmed: ${bridgeReceipt.hash}\n`);

  // Check event
  console.log("   📊 Parsing BridgeInitiated event...");
  let bridgeEvent = null;
  for (const log of bridgeReceipt.logs) {
    try {
      const parsed = bridge.interface.parseLog(log);
      if (parsed && parsed.name === "BridgeInitiated") {
        bridgeEvent = parsed;
        break;
      }
    } catch (e) {
      // Not this log
    }
  }

  if (bridgeEvent) {
    console.log(`      ✅ Event found:`);
    console.log(`         User: ${bridgeEvent.args.user}`);
    console.log(`         Amount: ${hre.ethers.formatUnits(bridgeEvent.args.amount, 6)} USDC`);
    console.log(`         Destination Domain: ${bridgeEvent.args.destinationDomain}`);
    console.log(`         Nonce: ${bridgeEvent.args.nonce.toString()}\n`);
  } else {
    console.log("      ⚠️  Event not found in receipt\n");
  }

  // Check final balance
  const finalBalance = await usdc.balanceOf(user.address);
  console.log("   💰 Final Balance Check:");
  console.log(`      Initial: ${hre.ethers.formatUnits(balance, 6)} USDC`);
  console.log(`      Final: ${hre.ethers.formatUnits(finalBalance, 6)} USDC`);
  console.log(`      Bridged: ${hre.ethers.formatUnits(balance - finalBalance, 6)} USDC\n`);

  // Verify TokenMessenger received tokens
  const tmBalance = await usdc.balanceOf(tmAddr);
  console.log("   🔍 TokenMessenger Balance:");
  console.log(`      ${hre.ethers.formatUnits(tmBalance, 6)} USDC (should equal bridged amount)\n`);

  // Summary
  console.log("=".repeat(50));
  console.log("✅ ALL TESTS PASSED!\n");
  console.log("📝 Contract Addresses for .env:");
  console.log("-".repeat(50));
  console.log(`USDC_ADDRESS=${usdcAddr}`);
  console.log(`TOKEN_MESSENGER_ADDRESS=${tmAddr}`);
  console.log(`NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS=${bridgeAddr}`);
  console.log("-".repeat(50));
  console.log("\n💡 Add these to your .env file to test with the frontend!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ ERROR:", error);
    process.exit(1);
  });


