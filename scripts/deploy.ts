import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // 1. Deploy Fruity Token (Reward Token)
  const FruityToken = await (hre as any).ethers.getContractFactory("FruityToken");
  const fruit = await FruityToken.deploy();
  await fruit.waitForDeployment();
  const fruitAddress = await fruit.getAddress();
  console.log("FruityToken deployed to:", fruitAddress);

  // 2. Deploy Factory
  const FruityFactory = await (hre as any).ethers.getContractFactory("FruityFactory");
  const factory = await FruityFactory.deploy();
  await factory.waitForDeployment();
  const factoryAddress = await factory.getAddress();
  console.log("FruityFactory deployed to:", factoryAddress);

  // 3. Deploy MasterChef (Farming)
  const FruityMasterChef = await (hre as any).ethers.getContractFactory("FruityMasterChef");
  const chef = await FruityMasterChef.deploy(fruitAddress);
  await chef.waitForDeployment();
  const chefAddress = await chef.getAddress();
  console.log("FruityMasterChef deployed to:", chefAddress);

  // 4. Deploy Fruit Tokens (Tokens to Trade)
  const fruits = [
    { name: "Apple", symbol: "APL" },
    { name: "Banana", symbol: "BNN" },
    { name: "Grape", symbol: "GRP" },
    { name: "Strawberry", symbol: "STR" },
    { name: "Mango", symbol: "MNG" },
  ];

  const tokenAddresses: string[] = [];
  for (const fruit of fruits) {
    const FruitToken = await (hre as any).ethers.getContractFactory("FruitToken");
    const token = await FruitToken.deploy(fruit.name, fruit.symbol, 1000000);
    await token.waitForDeployment();
    const addr = await token.getAddress();
    tokenAddresses.push(addr);
    console.log(`${fruit.name} deployed to:`, addr);
  }

  // 5. Create some initial pairs
  console.log("Creating initial pairs...");
  for (let i = 0; i < tokenAddresses.length - 1; i++) {
    await factory.createPair(tokenAddresses[i], tokenAddresses[i+1]);
    const pair = await factory.getPair(tokenAddresses[i], tokenAddresses[i+1]);
    console.log(`Pair created for ${fruits[i].symbol}/${fruits[i+1].symbol} at:`, pair);
    
    // Add to MasterChef
    await chef.add(100, pair);
    console.log(`Pair added to MasterChef for farming.`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
