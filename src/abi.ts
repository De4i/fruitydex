export const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address, uint256) returns (bool)",
  "function allowance(address, address) view returns (uint256)",
  "function approve(address, uint256) returns (bool)",
  "function transferFrom(address, address, uint256) returns (bool)",
  "function mint(address, uint256)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)"
];

export const FACTORY_ABI = [
  "function getPair(address, address) view returns (address)",
  "function allPairs(uint256) view returns (address)",
  "function allPairsLength() view returns (uint256)",
  "function createPair(address, address) returns (address)",
  "event PairCreated(address indexed token0, address indexed token1, address pair, uint256)"
];

export const PAIR_ABI = [
  "function token0() view returns (address)",
  "function token1() view returns (address)",
  "function getReserves() view returns (uint112 reserve0, uint112 reserve1, uint32 blockTimestampLast)",
  "function price0CumulativeLast() view returns (uint256)",
  "function price1CumulativeLast() view returns (uint256)",
  "function kLast() view returns (uint256)",
  "function mint(address to) returns (uint256 liquidity)",
  "function burn(address to) returns (uint256 amount0, uint256 amount1)",
  "function swap(uint256 amount0Out, uint256 amount1Out, address to, bytes data)",
  "function skim(address to)",
  "function sync()",
  "function balanceOf(address) view returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function approve(address, uint256) returns (bool)",
  "function transfer(address, uint256) returns (bool)",
  "function transferFrom(address, address, uint256) returns (bool)"
];

export const MASTERCHEF_ABI = [
  "function fruit() view returns (address)",
  "function fruitPerBlock() view returns (uint256)",
  "function poolInfo(uint256) view returns (address lpToken, uint256 allocPoint, uint256 lastRewardBlock, uint256 accFruitPerShare)",
  "function userInfo(uint256, address) view returns (uint256 amount, uint256 rewardDebt)",
  "function totalAllocPoint() view returns (uint256)",
  "function pendingFruit(uint256, address) view returns (uint256)",
  "function deposit(uint256, uint256)",
  "function withdraw(uint256, uint256)",
  "function add(uint256, address)"
];

export const FAUCET_ABI = [
  "function claim(address token) external",
  "function lastClaim(address user, address token) view returns (uint256)",
  "event Claimed(address indexed user, address indexed token, uint256 amount)"
];
