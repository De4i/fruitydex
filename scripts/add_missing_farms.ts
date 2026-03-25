import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Adding missing farms with the account:", deployer.address);

  const masterChefAddress = "0xE4a787975A7E89dAeCE6beB36F9Ea2CD82DEE60f";
  const MasterChef = await (hre as any).ethers.getContractAt("FruityMasterChef", masterChefAddress);
  
  const newPairs = [
    "0xD83F1484AA439A2A5F77ed0b36889c7bBE5a33c7", // BNN_CHY
    "0x4c24aB60807A3FF39E425bEa03117684df70F41f", // BNN_ORG
    "0x36BA2d763a86D4e4f47ffbd28B700BE64083D86C", // CHY_GRP
    "0x5f7F5F7dcf88bE0b347513A91Fe3DADfD379187a"  // GRP_ORG
  ];

  for (const pair of newPairs) {
    console.log(`Adding pair ${pair} to MasterChef...`);
    const tx = await MasterChef.add(100, pair);
    await tx.wait();
    console.log(`Pair ${pair} added!`);
  }
  
  console.log("Missing farms added successfully!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
