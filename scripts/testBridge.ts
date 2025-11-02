import { ethers } from "hardhat";

/**
 * Test the bridge functionality locally
 */
async function main() {
  // Get deployed contract addresses from environment or use defaults
  const bridgeAddress = process.env.BRIDGE_ADDRESS || "";
  const usdcAddress = process.env.USDC_ADDRESS || "";

  if (!bridgeAddress || !usdcAddress) {
    console.error("Error: BRIDGE_ADDRESS and USDC_ADDRESS must be set");
    console.log("Run deployLocal.ts first or set addresses in .env");
    process.exit(1);
  }

  const [deployer, user] = await ethers.getSigners();
  console.log("Testing bridge with user:", user.address);

  // Get contracts
  const bridge = await ethers.getContractAt("UniARCBridge", bridgeAddress);
  const usdc = await ethers.getContractAt("MockUSDC", usdcAddress);

  // Check initial balance
  const initialBalance = await usdc.balanceOf(user.address);
  console.log(`Initial USDC balance: ${ethers.formatUnits(initialBalance, 6)}`);

  // Test parameters
  const bridgeAmount = ethers.parseUnits("100", 6); // 100 USDC
  const destinationDomain = 80002; // Polygon Amoy domain (example)
  
  // Convert user address to bytes32 for Circle CCTP format
  const mintRecipient = ethers.zeroPadValue(user.address, 32);
  console.log(`Bridge amount: ${ethers.formatUnits(bridgeAmount, 6)} USDC`);
  console.log(`Destination domain: ${destinationDomain}`);
  console.log(`Recipient (bytes32): ${mintRecipient}`);

  // Approve bridge to spend USDC
  console.log("\n1. Approving bridge to spend USDC...");
  const approveTx = await usdc.connect(user).approve(bridgeAddress, bridgeAmount);
  await approveTx.wait();
  console.log("✅ Approval confirmed");

  // Execute bridge
  console.log("\n2. Executing bridge...");
  const bridgeTx = await bridge.connect(user).bridgeOut(
    bridgeAmount,
    destinationDomain,
    mintRecipient
  );
  const receipt = await bridgeTx.wait();
  console.log("✅ Bridge transaction confirmed");

  // Get BridgeInitiated event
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
    console.log("\n📊 Bridge Event:");
    console.log("  User:", parsed?.args.user);
    console.log("  Amount:", ethers.formatUnits(parsed?.args.amount, 6), "USDC");
    console.log("  Destination Domain:", parsed?.args.destinationDomain);
    console.log("  Nonce:", parsed?.args.nonce.toString());
  }

  // Check final balance
  const finalBalance = await usdc.balanceOf(user.address);
  console.log(`\n💰 Final USDC balance: ${ethers.formatUnits(finalBalance, 6)}`);
  console.log(`📉 Bridged: ${ethers.formatUnits(initialBalance - finalBalance, 6)} USDC`);

  console.log("\n✅ Bridge test completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

