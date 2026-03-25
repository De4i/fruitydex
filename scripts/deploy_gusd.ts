import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Deploying gUSD with the account:", deployer.address);

  const FruitToken = await (hre as any).ethers.getContractFactory("FruitToken");
  const initialSupply = 1000000000; // 1 Billion
  const gusd = await FruitToken.deploy("Gen USD", "gUSD", initialSupply);
  await gusd.waitForDeployment();
  const gusdAddress = await gusd.getAddress();
  console.log("gUSD deployed to:", gusdAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
