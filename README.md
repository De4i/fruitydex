# FruityDEX

FruityDEX is a Decentralized Exchange (DEX) running on the GenLayer testnet. This DEX allows users to swap fruit tokens (such as Apple, Banana, Cherry, Grape, Orange) and the stablecoin gUSDC in a peer-to-peer manner, without centralized intermediaries.

## Key Features

### Swap Tokens
- Swap fruit tokens with gUSDC or between fruit tokens.
- Simple interface for exchanging assets with prices determined by Automated Market Maker (AMM).

### Liquidity Pools
- Provide liquidity to pools to earn trading fees.
- Pools available for token pairs like APL-BNN, APL-gUSDC, etc.

### Farming (Yield Farming)
- Stake LP tokens in MasterChef to earn FruityToken rewards.
- High APR to encourage community participation.

### Faucet
- Claim free tokens for testing on the testnet.

## Technology

- **Blockchain**: GenLayer Testnet (Chain ID: 4221)
- **Smart Contracts**: Solidity, using OpenZeppelin for ERC20 and Ownable.
- **Frontend**: React + TypeScript, built with Vite.
- **Library**: Ethers.js for blockchain interactions.
- **Deployment**: Hardhat for compiling and deploying contracts.

## Project Structure

- `contracts/`: Solidity smart contracts (FruityToken, FruitToken, FruityFactory, FruityPair, FruityMasterChef, Faucet).
- `scripts/`: Deployment and setup scripts (TypeScript).
- `src/`: React frontend (App.tsx, constants.ts, abi.ts).
- `artifacts/`: Build artifacts from Hardhat.
- `hardhat.config.cjs`: Hardhat configuration for GenLayer testnet.

## Installation and Setup

### Prerequisites
- Node.js (version 18+)
- npm or yarn
- Wallet with private key for deployment (use environment variables)

### Installation Steps

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd fruitydex
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup environment:
   - Copy `.env.example` to `.env`
   - Fill in `PRIVATE_KEY` with your wallet's private key (for deployment).
   - Fill in `GEMINI_API_KEY` if needed for AI features (optional).

4. Compile smart contracts:
   ```bash
   npx hardhat compile
   ```

5. Deploy contracts (ensure wallet has GEN for gas):
   ```bash
   npx hardhat run scripts/deploy.ts --network genlayer
   ```

6. Run frontend locally:
   ```bash
   npm run dev
   ```

## Usage

### Frontend
- Access the app in the browser (default: http://localhost:5173)
- Connect wallet (MetaMask or wallets supporting GenLayer).
- Swap tokens, add liquidity, or farm rewards.

### Smart Contracts
- Factory: Create new token pairs.
- Pair: Manage liquidity and swaps.
- MasterChef: Farming rewards.
- Faucet: Test token distribution.

## Security
- Do not commit private keys to the repository.
- Use environment variables for sensitive data.
- Test contracts on testnet before mainnet.

## Contributing
- Fork the repository.
- Create a branch for new features.
- Submit a pull request.

## License
MIT License.

## Links
- Explorer: https://explorer-asimov.genlayer.com
- RPC: https://zksync-os-testnet-genlayer.zksync.dev

## Lisensi
MIT License.

## Link
- Explorer: https://explorer-asimov.genlayer.com
- RPC: https://zksync-os-testnet-genlayer.zksync.dev
