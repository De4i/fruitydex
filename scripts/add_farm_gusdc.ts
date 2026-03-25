import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Adding farm with the account:", deployer.address);

  const masterChefAddress = "0xE4a787975A7E89dAeCE6beB36F9Ea2CD82DEE60f";
  const pairAddress = "0xbfB4d8e47EACe38744D2793c533F0EB78Cd6C36E";

  const MasterChef = await (hre as any).ethers.getContractAt("FruityMasterChef", masterChefAddress);
  
  console.log(`Adding pair ${pairAddress} to MasterChef...`);
  const tx = await MasterChef.add(100, pairAddress);
  await tx.wait();
  
  console.log("Farm added successfully!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
