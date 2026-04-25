# Decentralised Identity System

A decentralized identity (DID) platform where users can manage their credentials, and authorized issuers can verify them on the Ethereum blockchain.

## Features

- **User Dashboard**: Upload credentials securely (hashes stored via IPFS logic) and view credential statuses.
- **Verification Portal**: Issuers can review and verify pending credentials.
- **Smart Contracts**: Built with Solidity and deployed via Hardhat to manage credential states on-chain.
- **Modern Web Interface**: Responsive and beautiful frontend built with React, Vite, and TailwindCSS.
- **Web3 Integration**: Seamless wallet connection and interaction using `ethers.js`.

## Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: TailwindCSS 4
- **Routing**: React Router v7
- **Web3**: ethers.js v6

### Backend / Blockchain
- **Smart Contracts**: Solidity (^0.8.0)
- **Development Environment**: Hardhat

## Project Structure

```text
├── blockchain/           # Hardhat project (contracts, scripts, tests)
│   ├── contracts/        # Solidity smart contracts (DIDSystem.sol)
│   ├── scripts/          # Deployment scripts
│   └── hardhat.config.js # Hardhat configuration
├── frontend/             # React/Vite web application
│   ├── src/              # React components, pages, and utils
│   │   ├── components/   # UI components (Dashboard, ConnectWallet, etc.)
│   │   ├── utils/        # Helper functions (contract interaction, IPFS)
│   │   └── App.jsx       # Main application routing
│   ├── index.html        # Entry HTML
│   └── vite.config.js    # Vite configuration
└── README.md             # This file
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [MetaMask](https://metamask.io/) or another Web3 wallet extension

### 1. Blockchain Setup

Navigate to the `blockchain` directory to set up the smart contracts:

```bash
cd blockchain
npm install
```

Compile the smart contracts:
```bash
npx hardhat compile
```

Deploy the contract to a local Hardhat network:
```bash
# Start a local node in one terminal:
npx hardhat node

# In another terminal, deploy the contract:
npx hardhat run scripts/deploy.js --network localhost
```

*Note: Copy the deployed contract address. You will need it to configure the frontend.*

### 2. Frontend Setup

Navigate to the `frontend` directory:

```bash
cd ../frontend
npm install
```

Update the contract address:
- Open `frontend/src/utils/contract.js` (or similar configuration file).
- Replace the placeholder contract address with the one you received during deployment.

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Usage Workflow

1. **Connect Wallet**: Click "Connect Wallet" on the home page to link your MetaMask account.
2. **Upload Credential**: Navigate to the upload page and submit your document hash.
3. **Verification**: Switch to an issuer account in MetaMask, navigate to the verification page, and verify the submitted credentials.
4. **Status Check**: The user can check their dashboard to see the updated verified status of their credentials.

## License

This project is licensed under the MIT License.