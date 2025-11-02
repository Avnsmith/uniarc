import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying UniARCBridge with account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  // TODO: Update these addresses with actual Circle Bridge Kit contract addresses for Arc Testnet
  const TOKEN_MESSENGER = process.env.TOKEN_MESSENGER_ADDRESS || "0x0000000000000000000000000000000000000000";
  const USDC = process.env.USDC_ADDRESS || "0x0000000000000000000000000000000000000000";

  if (TOKEN_MESSENGER === "0x0000000000000000000000000000000000000000" || 
      USDC === "0x0000000000000000000000000000000000000000") {
    console.error("ERROR: Please set TOKEN_MESSENGER_ADDRESS and USDC_ADDRESS in .env");
    process.exit(1);
  }

  const UniARCBridge = await ethers.getContractFactory("UniARCBridge");
  const bridge = await UniARCBridge.deploy(TOKEN_MESSENGER, USDC);

  await bridge.waitForDeployment();

  console.log("UniARCBridge deployed to:", await bridge.getAddress());
  console.log("TokenMessenger:", TOKEN_MESSENGER);
  console.log("USDC:", USDC);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });


