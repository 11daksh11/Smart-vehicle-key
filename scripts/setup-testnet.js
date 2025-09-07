#!/usr/bin/env node

/**
 * Testnet Setup Script for Smart Vehicle Key System
 * This script helps you set up and deploy to various testnets
 */

const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

// Testnet configurations
const TESTNETS = {
  mumbai: {
    name: "Mumbai Testnet (Polygon)",
    chainId: 80001,
    rpcUrl: "https://rpc-mumbai.maticvigil.com",
    explorer: "https://mumbai.polygonscan.com",
    faucet: "https://faucet.polygon.technology/",
    currency: "MATIC",
    gasPrice: "20 gwei"
  },
  sepolia: {
    name: "Sepolia Testnet (Ethereum)",
    chainId: 11155111,
    rpcUrl: "https://sepolia.infura.io/v3/YOUR_INFURA_KEY",
    explorer: "https://sepolia.etherscan.io",
    faucet: "https://sepoliafaucet.com/",
    currency: "ETH",
    gasPrice: "20 gwei"
  },
  goerli: {
    name: "Goerli Testnet (Ethereum) - Deprecated",
    chainId: 5,
    rpcUrl: "https://goerli.infura.io/v3/YOUR_INFURA_KEY",
    explorer: "https://goerli.etherscan.io",
    faucet: "https://goerlifaucet.com/",
    currency: "ETH",
    gasPrice: "20 gwei"
  }
};

async function main() {
  console.log("🚗 Smart Vehicle Key - Testnet Setup\n");

  // Check if .env file exists
  if (!fs.existsSync(".env")) {
    console.log("❌ .env file not found!");
    console.log("📝 Please copy .env.example to .env and configure it:");
    console.log("   cp .env.example .env");
    console.log("   # Then edit .env with your private key and API keys\n");
    return;
  }

  // Load environment variables
  require("dotenv").config();

  if (!process.env.PRIVATE_KEY) {
    console.log("❌ PRIVATE_KEY not found in .env file!");
    console.log("📝 Please add your private key to the .env file\n");
    return;
  }

  // Display available testnets
  console.log("🌐 Available Testnets:\n");
  Object.entries(TESTNETS).forEach(([key, config], index) => {
    console.log(`${index + 1}. ${config.name}`);
    console.log(`   Chain ID: ${config.chainId}`);
    console.log(`   Currency: ${config.currency}`);
    console.log(`   Explorer: ${config.explorer}`);
    console.log(`   Faucet: ${config.faucet}\n`);
  });

  // Get user's wallet address
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY);
  console.log(`👤 Your wallet address: ${wallet.address}\n`);

  // Check balances on different networks
  console.log("💰 Checking balances on testnets...\n");
  
  for (const [networkName, config] of Object.entries(TESTNETS)) {
    try {
      const provider = new ethers.JsonRpcProvider(config.rpcUrl);
      const balance = await provider.getBalance(wallet.address);
      const balanceInEth = ethers.formatEther(balance);
      
      console.log(`${config.name}:`);
      console.log(`   Balance: ${balanceInEth} ${config.currency}`);
      
      if (parseFloat(balanceInEth) < 0.01) {
        console.log(`   ⚠️  Low balance! Get test tokens from: ${config.faucet}`);
      } else {
        console.log(`   ✅ Sufficient balance for deployment`);
      }
      console.log();
    } catch (error) {
      console.log(`${config.name}:`);
      console.log(`   ❌ Error checking balance: ${error.message}\n`);
    }
  }

  // Deployment instructions
  console.log("🚀 Deployment Commands:\n");
  console.log("For Mumbai Testnet:");
  console.log("  npm run deploy:mumbai\n");
  
  console.log("For Sepolia Testnet:");
  console.log("  npx hardhat run scripts/deploy.js --network sepolia\n");
  
  console.log("For Goerli Testnet:");
  console.log("  npx hardhat run scripts/deploy.js --network goerli\n");

  // Contract verification
  console.log("🔍 Contract Verification:\n");
  console.log("After deployment, verify your contract:");
  console.log("  npx hardhat verify --network mumbai <CONTRACT_ADDRESS>\n");

  // Frontend configuration
  console.log("🌐 Frontend Configuration:\n");
  console.log("Update your frontend with the deployed contract address and network details.\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Setup failed:", error);
    process.exit(1);
  });
