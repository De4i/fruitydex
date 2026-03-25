import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Adding multiple farms with the account:", deployer.address);

  const masterChefAddress = "0xE4a787975A7E89dAeCE6beB36F9Ea2CD82DEE60f";
  const MasterChef = await (hre as any).ethers.getContractAt("FruityMasterChef", masterChefAddress);
  
  const newPairs = [
    "0x04Ef17Dc09bF7c5E677208DC3773b0e8ec4D3999", // BNN_gUSDC
    "0x780650730945a6CA589f9d9DBb99E4E00b685A79", // CHY_gUSDC
    "0x87249A9E636A35D25b3fdB08bd494e949835ccAf", // GRP_gUSDC
    "0x0fbc7Dfe666DdfeF046Df54197c5C108fD94125F", // ORG_gUSDC
    "0x93320F26fC68Ca2eFC63A645C0Ac0FA8AE543E70", // BNN_GRP
    "0xEE814931E3d394FCf58314C092D8987537ddC75c"  // CHY_ORG
  ];

  for (const pair of newPairs) {
    console.log(`Adding pair ${pair} to MasterChef...`);
    const tx = await MasterChef.add(100, pair);
    await tx.wait();
    console.log(`Pair ${pair} added!`);
  }
  
  console.log("All farms added successfully!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
