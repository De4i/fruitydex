import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Deploying gUSDC with the account:", deployer.address);

  const FruitToken = await (hre as any).ethers.getContractFactory("FruitToken");
  const initialSupply = 1000000000; // 1 Billion
  const gusdc = await FruitToken.deploy("Gen USDC", "gUSDC", initialSupply);
  await gusdc.waitForDeployment();
  const gusdcAddress = await gusdc.getAddress();
  console.log("gUSDC deployed to:", gusdcAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
