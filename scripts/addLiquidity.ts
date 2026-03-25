import hre from "hardhat";

async function main() {
  const [deployer] = await (hre as any).ethers.getSigners();
  console.log("Adding liquidity with the account:", deployer.address);

  const PAIRS = [
    { name: "APL/BNN", address: "0xE47b814f7e9286B727337d5c54e5A62Bb5C193DC" },
    { name: "BNN/GRP", address: "0x90342939D317CC8ba4b689333a17F59400a42c09" },
    { name: "GRP/STR", address: "0x9105da1D029bf0B5ccD41D8a7184813a7020E6D6" },
    { name: "STR/MNG", address: "0x7599a34aF536B8f176ACc297D9341Cee59217edB" },
  ];
  
  for (const pair of PAIRS) {
    console.log(`Minting 1000 LP tokens for ${pair.name}...`);
    const FruityPair = await (hre as any).ethers.getContractAt("FruityPair", pair.address);
    const amount = (hre as any).ethers.parseEther("1000");
    const tx = await FruityPair.mint(deployer.address, amount);
    const receipt = await tx.wait();
    console.log(`${pair.name} Liquidity added! Hash:`, receipt.hash);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
