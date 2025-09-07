#!/usr/bin/env node

/**
 * Balance Checker Script
 * Checks wallet balance on different testnets
 */

const { ethers } = require("hardhat");

async function main() {
  console.log("💰 Wallet Balance Checker\n");

  // Get network information
  const network = await ethers.provider.getNetwork();
  const networkName = network.name;
  const chainId = network.chainId.toString();
  
  console.log(`🌐 Network: ${networkName} (Chain ID: ${chainId})\n`);

  // Get wallet information
  const [wallet] = await ethers.getSigners();
  const address = await wallet.getAddress();
  const balance = await ethers.provider.getBalance(address);
  const balanceInEth = ethers.formatEther(balance);
  
  console.log(`👤 Wallet Address: ${address}`);
  console.log(`💰 Balance: ${balanceInEth} ETH`);
  
  // Check if balance is sufficient for deployment
  const minBalance = ethers.parseEther("0.01");
  if (balance < minBalance) {
    console.log(`⚠️  Low balance! Minimum recommended: 0.01 ETH`);
    console.log(`💡 Get test tokens from the appropriate faucet:`);
    
    if (chainId === "80001") {
      console.log(`   Mumbai Testnet: https://faucet.polygon.technology/`);
    } else if (chainId === "11155111") {
      console.log(`   Sepolia Testnet: https://sepoliafaucet.com/`);
    } else if (chainId === "5") {
      console.log(`   Goerli Testnet: https://goerlifaucet.com/`);
    }
  } else {
    console.log(`✅ Sufficient balance for deployment`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
