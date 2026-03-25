import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Creating multiple pairs with the account:", deployer.address);

  const factoryAddress = "0x17e7Ff391bfaFF7fF7455A50E8Fe4d4a2e581a53";
  const tokens = {
    APL: "0xC30137f61B723338523fFE48F5C19319CcB87907",
    BNN: "0x7375891deA49fBBf2927c973ceeb7503769aF15C",
    CHY: "0xC45A1e5990C9e183089c8e053126fFAeEA67Df1A",
    GRP: "0x6cF7F1Ccf0E701abd95d62F0B678A1CD32cD8CB7",
    ORG: "0x31768165Cf18638fe1C9d1d35386B522CCc53224",
    gUSDC: "0x6dcfF3f340533289Be8BE52b6507cfa212c20500"
  };

  const FruityFactory = await (hre as any).ethers.getContractAt("FruityFactory", factoryAddress);
  
  const pairsToCreate = [
    ["BNN", "gUSDC"],
    ["CHY", "gUSDC"],
    ["GRP", "gUSDC"],
    ["ORG", "gUSDC"],
    ["BNN", "GRP"],
    ["CHY", "ORG"]
  ];

  for (const [t1, t2] of pairsToCreate) {
    const addr1 = tokens[t1 as keyof typeof tokens];
    const addr2 = tokens[t2 as keyof typeof tokens];
    
    console.log(`Checking/Creating pair for ${t1} and ${t2}...`);
    let pairAddress = await FruityFactory.getPair(addr1, addr2);
    
    if (pairAddress === "0x0000000000000000000000000000000000000000") {
      const tx = await FruityFactory.createPair(addr1, addr2);
      await tx.wait();
      pairAddress = await FruityFactory.getPair(addr1, addr2);
      console.log(`Pair ${t1}_${t2} created at: ${pairAddress}`);
    } else {
      console.log(`Pair ${t1}_${t2} already exists at: ${pairAddress}`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
