import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Creating pair with the account:", deployer.address);

  const factoryAddress = "0x17e7Ff391bfaFF7fF7455A50E8Fe4d4a2e581a53";
  const gusdc = "0x6dcfF3f340533289Be8BE52b6507cfa212c20500";
  const apl = "0xC30137f61B723338523fFE48F5C19319CcB87907";

  const FruityFactory = await (hre as any).ethers.getContractAt("FruityFactory", factoryAddress);
  
  console.log(`Creating pair for gUSDC (${gusdc}) and APL (${apl})...`);
  const tx = await FruityFactory.createPair(gusdc, apl);
  await tx.wait();
  
  const pairAddress = await FruityFactory.getPair(gusdc, apl);
  console.log("Pair created at:", pairAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
