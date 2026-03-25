import pkg from "hardhat";
const { ethers } = pkg;

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // 1. Deploy FruityToken (Reward Token)
  const FruityToken = await ethers.getContractFactory("FruityToken");
  const fruityToken = await FruityToken.deploy();
  await fruityToken.waitForDeployment();
  const fruityTokenAddress = await fruityToken.getAddress();
  console.log("FruityToken deployed to:", fruityTokenAddress);

  // 2. Deploy FruityFactory
  const FruityFactory = await ethers.getContractFactory("FruityFactory");
  const factory = await FruityFactory.deploy();
  await factory.waitForDeployment();
  const factoryAddress = await factory.getAddress();
  console.log("FruityFactory deployed to:", factoryAddress);

  // 3. Deploy FruityMasterChef
  const FruityMasterChef = await ethers.getContractFactory("FruityMasterChef");
  const masterChef = await FruityMasterChef.deploy(fruityTokenAddress);
  await masterChef.waitForDeployment();
  const masterChefAddress = await masterChef.getAddress();
  console.log("FruityMasterChef deployed to:", masterChefAddress);

  // Transfer ownership of FruityToken to MasterChef for minting rewards
  await fruityToken.transferOwnership(masterChefAddress);
  console.log("FruityToken ownership transferred to MasterChef");

  // 4. Deploy individual Fruit Tokens for trading
  const tokens = [
    { name: "Apple", symbol: "APL" },
    { name: "Banana", symbol: "BNN" },
    { name: "Cherry", symbol: "CHY" },
    { name: "Grape", symbol: "GRP" },
    { name: "Orange", symbol: "ORG" },
    { name: "Gen USDC", symbol: "gUSDC" },
  ];

  const deployedTokens = [];
  const FruitToken = await ethers.getContractFactory("FruitToken");
  for (const token of tokens) {
    const deployedToken = await FruitToken.deploy(token.name, token.symbol, ethers.parseEther("1000000000"));
    await deployedToken.waitForDeployment();
    const address = await deployedToken.getAddress();
    console.log(`${token.name} deployed to:`, address);
    deployedTokens.push({ ...token, address });
  }

  // 5. Create initial pairs and add to MasterChef
  // We want to create pairs for all combinations defined in the FARMS list
  const farmPairs = [
    ["APL", "BNN"],
    ["APL", "CHY"],
    ["APL", "GRP"],
    ["APL", "ORG"],
    ["APL", "gUSDC"],
    ["BNN", "gUSDC"],
    ["CHY", "gUSDC"],
    ["GRP", "gUSDC"],
    ["ORG", "gUSDC"],
    ["BNN", "GRP"],
    ["CHY", "ORG"],
    ["BNN", "CHY"],
    ["BNN", "ORG"],
    ["CHY", "GRP"],
    ["GRP", "ORG"],
  ];

  for (const [s1, s2] of farmPairs) {
    const t1 = deployedTokens.find(t => t.symbol === s1);
    const t2 = deployedTokens.find(t => t.symbol === s2);
    
    if (t1 && t2) {
      console.log(`Creating pair for ${s1} and ${s2}...`);
      await factory.createPair(t1.address, t2.address);
      const pairAddress = await factory.getPair(t1.address, t2.address);
      console.log(`Pair created at: ${pairAddress}`);

      // Add to MasterChef (allocPoint = 100)
      await masterChef.add(100, pairAddress);
      console.log(`Pair added to MasterChef pool`);
    }
  }

  // 6. Deploy Faucet and fund it
  const Faucet = await ethers.getContractFactory("Faucet");
  const faucet = await Faucet.deploy();
  await faucet.waitForDeployment();
  const faucetAddress = await faucet.getAddress();
  console.log("Faucet deployed to:", faucetAddress);

  // Fund the faucet with 100,000 of each token
  const fundAmount = ethers.parseEther("100000");
  for (const token of deployedTokens) {
    const tokenContract = await ethers.getContractAt("FruitToken", token.address);
    console.log(`Funding faucet with 100,000 ${token.symbol}...`);
    await tokenContract.transfer(faucetAddress, fundAmount);
  }

  console.log("\nDeployment Summary:");
  console.log("-------------------");
  console.log("FruityToken:", fruityTokenAddress);
  console.log("FruityFactory:", factoryAddress);
  console.log("FruityMasterChef:", masterChefAddress);
  deployedTokens.forEach(t => console.log(`${t.name} (${t.symbol}): ${t.address}`));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
