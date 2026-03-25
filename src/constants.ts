export const FRUITY_TOKEN_ADDRESS = "0x32e34400FE18D960776fcb04eB3001a5C4b33EA6";
export const FACTORY_ADDRESS = "0xD943561968893Ed53809A2d756b75E4567632524";
export const MASTERCHEF_ADDRESS = "0x790c433B110e1b0C4d7e732f552C53969F65B945";
export const FAUCET_ADDRESS = "0x4B21F5bad80b7f88fD7f0C96eb8371e0f333614c";

export const FRUIT_TOKENS = [
  { name: "Apple", symbol: "APL", address: "0x73D18a6B27A795B029175ad382fa15e73355d85f", icon: "🍎" },
  { name: "Banana", symbol: "BNN", address: "0x63eA92993388452A26F70687A717134a6d510Faf", icon: "🍌" },
  { name: "Cherry", symbol: "CHY", address: "0x7352aE9f0E4DE6AA9fa360ef4e7d82C9c163a959", icon: "🍒" },
  { name: "Grape", symbol: "GRP", address: "0x96b09AD1455807230b36a5e056744E8cb1D600B0", icon: "🍇" },
  { name: "Orange", symbol: "ORG", address: "0x0A19966826e512df789FD17e9C2980426B90dCbD", icon: "🍊" },
  { name: "Gen USDC", symbol: "gUSDC", address: "0xC9F5015450130aF52243f3B7c7D2b68836CC177c", icon: "💵" },
  { name: "GenLayer", symbol: "GEN", address: "0x0000000000000000000000000000000000000000", icon: "💎" },
];

export const CONTRACT_ADDRESSES = {
  FACTORY: FACTORY_ADDRESS,
  MASTERCHEF: MASTERCHEF_ADDRESS,
  FRUIT: FRUITY_TOKEN_ADDRESS,
  PAIRS: {
    "APL_BNN": "0xD54be66524D5AA621e40CA4F694A32751a2A352F",
    "APL_CHY": "0xBA8EA1ed4e8e2A01AE2EE7BD12ed10018a473bf6",
    "APL_GRP": "0x8c464250A3d0B18E0C965B868A598826943847F9",
    "APL_ORG": "0xDC749459d2d149D688e7c7F6CF9408FD9602C008",
    "APL_gUSDC": "0xBD44E909126007904dE9e3B976e307514D4e7D46",
    "BNN_gUSDC": "0x02B0a860e8E71F035bBCfbc17AcF14AcA4A3fADd",
    "CHY_gUSDC": "0x146dE52DCB16b3C0a63a41D777dD97585A8022bC",
    "GRP_gUSDC": "0x6EeB8250c674F4dA28D95f4D7351781a146fC407",
    "ORG_gUSDC": "0x7428eFF67d3Ea2Cf210D21D9Bf8378562901b8fE",
    "BNN_GRP": "0x75Fbfd60203D0D1198A138795182CFCA312D7a43",
    "CHY_ORG": "0xBe9D41cd344E6B0B1847BC0c8E2c2BCD72e95748",
    "BNN_CHY": "0x92e725DBd6E84DBFd3Ac4a62C2Ecc4eBa4AA69FE",
    "BNN_ORG": "0x472b023B3f1BfA0BAd0C3fE96fBdC5e091F49e8f",
    "CHY_GRP": "0xc2346191c97dcc6c45F47a8a5df4710861dB2757",
    "GRP_ORG": "0x7e62BbA58Bf4C8bb78e501613A5E49e5B0deb06C",
  }
};

export const NETWORK_CONFIG = {
  RPC_URL: "https://zksync-os-testnet-genlayer.zksync.dev",
  CHAIN_ID: 4221,
  SYMBOL: "GEN",
  EXPLORER: "https://explorer-asimov.genlayer.com"
};

export const FARMS = [
  { pid: 0, name: "APL-BNN LP", symbol: "APL_BNN", type: "lp", icon1: "🍎", icon2: "🍌", apr: "420%", tokenAddress: "0xD54be66524D5AA621e40CA4F694A32751a2A352F" },
  { pid: 1, name: "APL-CHY LP", symbol: "APL_CHY", type: "lp", icon1: "🍎", icon2: "🍒", apr: "380%", tokenAddress: "0xBA8EA1ed4e8e2A01AE2EE7BD12ed10018a473bf6" },
  { pid: 2, name: "APL-GRP LP", symbol: "APL_GRP", type: "lp", icon1: "🍎", icon2: "🍇", apr: "350%", tokenAddress: "0x8c464250A3d0B18E0C965B868A598826943847F9" },
  { pid: 3, name: "APL-ORG LP", symbol: "APL_ORG", type: "lp", icon1: "🍎", icon2: "🍊", apr: "320%", tokenAddress: "0xDC749459d2d149D688e7c7F6CF9408FD9602C008" },
  { pid: 4, name: "APL-gUSDC LP", symbol: "APL_gUSDC", type: "lp", icon1: "🍎", icon2: "💵", apr: "500%", tokenAddress: "0xBD44E909126007904dE9e3B976e307514D4e7D46" },
  { pid: 5, name: "BNN-gUSDC LP", symbol: "BNN_gUSDC", type: "lp", icon1: "🍌", icon2: "💵", apr: "450%", tokenAddress: "0x02B0a860e8E71F035bBCfbc17AcF14AcA4A3fADd" },
  { pid: 6, name: "CHY-gUSDC LP", symbol: "CHY_gUSDC", type: "lp", icon1: "🍒", icon2: "💵", apr: "430%", tokenAddress: "0x146dE52DCB16b3C0a63a41D777dD97585A8022bC" },
  { pid: 7, name: "GRP-gUSDC LP", symbol: "GRP_gUSDC", type: "lp", icon1: "🍇", icon2: "💵", apr: "410%", tokenAddress: "0x6EeB8250c674F4dA28D95f4D7351781a146fC407" },
  { pid: 8, name: "ORG-gUSDC LP", symbol: "ORG_gUSDC", type: "lp", icon1: "🍊", icon2: "💵", apr: "400%", tokenAddress: "0x7428eFF67d3Ea2Cf210D21D9Bf8378562901b8fE" },
  { pid: 9, name: "BNN-GRP LP", symbol: "BNN_GRP", type: "lp", icon1: "🍌", icon2: "🍇", apr: "390%", tokenAddress: "0x75Fbfd60203D0D1198A138795182CFCA312D7a43" },
  { pid: 10, name: "CHY-ORG LP", symbol: "CHY_ORG", type: "lp", icon1: "🍒", icon2: "🍊", apr: "370%", tokenAddress: "0xBe9D41cd344E6B0B1847BC0c8E2c2BCD72e95748" },
  { pid: 11, name: "BNN-CHY LP", symbol: "BNN_CHY", type: "lp", icon1: "🍌", icon2: "🍒", apr: "360%", tokenAddress: "0x92e725DBd6E84DBFd3Ac4a62C2Ecc4eBa4AA69FE" },
  { pid: 12, name: "BNN-ORG LP", symbol: "BNN_ORG", type: "lp", icon1: "🍌", icon2: "🍊", apr: "340%", tokenAddress: "0x472b023B3f1BfA0BAd0C3fE96fBdC5e091F49e8f" },
  { pid: 13, name: "CHY-GRP LP", symbol: "CHY_GRP", type: "lp", icon1: "🍒", icon2: "🍇", apr: "330%", tokenAddress: "0xc2346191c97dcc6c45F47a8a5df4710861dB2757" },
  { pid: 14, name: "GRP-ORG LP", symbol: "GRP_ORG", type: "lp", icon1: "🍇", icon2: "🍊", apr: "310%", tokenAddress: "0x7e62BbA58Bf4C8bb78e501613A5E49e5B0deb06C" },
];
