#!/usr/bin/env node

/**
 * Testnet Deployment Script for Smart Vehicle Key System
 * Deploys to various testnets with comprehensive logging
 */

const { ethers } = require("hardhat");
const fs = require("fs");

async function main() {
  console.log("🚗 Deploying Smart Vehicle Key Contract to Testnet...\n");

  // Get network information
  const network = await ethers.provider.getNetwork();
  const networkName = network.name;
  const chainId = network.chainId.toString();
  
  console.log(`🌐 Network: ${networkName} (Chain ID: ${chainId})\n`);

  // Get deployer information
  const [deployer] = await ethers.getSigners();
  const deployerAddress = await deployer.getAddress();
  const balance = await ethers.provider.getBalance(deployerAddress);
  
  console.log(`👤 Deploying with account: ${deployerAddress}`);
  console.log(`💰 Account balance: ${ethers.formatEther(balance)} ETH\n`);

  if (balance === 0n) {
    console.log("❌ Insufficient balance for deployment!");
    console.log("💡 Get test tokens from the appropriate faucet:\n");
    
    if (chainId === "80001") {
      console.log("   Mumbai Testnet: https://faucet.polygon.technology/");
    } else if (chainId === "11155111") {
      console.log("   Sepolia Testnet: https://sepoliafaucet.com/");
    } else if (chainId === "5") {
      console.log("   Goerli Testnet: https://goerlifaucet.com/");
    }
    return;
  }

  // Deploy the contract
  console.log("📦 Deploying VehicleKey contract...");
  const VehicleKey = await ethers.getContractFactory("VehicleKey");
  
  const vehicleKey = await VehicleKey.deploy();
  await vehicleKey.waitForDeployment();
  
  const contractAddress = await vehicleKey.getAddress();
  console.log(`✅ VehicleKey deployed to: ${contractAddress}`);

  // Get deployment transaction details
  const deploymentTx = vehicleKey.deploymentTransaction();
  if (deploymentTx) {
    const receipt = await deploymentTx.wait();
    console.log(`⛽ Gas used: ${receipt.gasUsed.toString()}`);
    console.log(`⛽ Gas price: ${ethers.formatUnits(receipt.gasPrice, "gwei")} gwei`);
    console.log(`⛽ Transaction cost: ${ethers.formatEther(receipt.gasUsed * receipt.gasPrice)} ETH`);
  }

  // Verify contract owner
  const owner = await vehicleKey.owner();
  console.log(`👑 Contract owner: ${owner}`);

  // Save deployment information
  const deploymentInfo = {
    network: networkName,
    chainId: chainId,
    contractAddress: contractAddress,
    deployer: deployerAddress,
    owner: owner,
    deploymentTime: new Date().toISOString(),
    gasUsed: deploymentTx ? (await deploymentTx.wait()).gasUsed.toString() : "N/A"
  };

  // Save to deployment log
  const deploymentLogPath = "deployments.json";
  let deployments = [];
  
  if (fs.existsSync(deploymentLogPath)) {
    deployments = JSON.parse(fs.readFileSync(deploymentLogPath, "utf8"));
  }
  
  deployments.push(deploymentInfo);
  fs.writeFileSync(deploymentLogPath, JSON.stringify(deployments, null, 2));

  // Update .env file with contract address
  if (fs.existsSync(".env")) {
    let envContent = fs.readFileSync(".env", "utf8");
    
    // Update or add contract address
    if (envContent.includes("CONTRACT_ADDRESS=")) {
      envContent = envContent.replace(/CONTRACT_ADDRESS=.*/, `CONTRACT_ADDRESS=${contractAddress}`);
    } else {
      envContent += `\nCONTRACT_ADDRESS=${contractAddress}\n`;
    }
    
    // Update or add network ID
    if (envContent.includes("NETWORK_ID=")) {
      envContent = envContent.replace(/NETWORK_ID=.*/, `NETWORK_ID=${chainId}`);
    } else {
      envContent += `NETWORK_ID=${chainId}\n`;
    }
    
    fs.writeFileSync(".env", envContent);
    console.log("📝 Updated .env file with contract address and network ID");
  }

  // Display next steps
  console.log("\n🎉 Deployment completed successfully!");
  console.log("\n📋 Next steps:");
  console.log("1. Verify your contract on the block explorer:");
  
  if (chainId === "80001") {
    console.log(`   https://mumbai.polygonscan.com/address/${contractAddress}`);
  } else if (chainId === "11155111") {
    console.log(`   https://sepolia.etherscan.io/address/${contractAddress}`);
  } else if (chainId === "5") {
    console.log(`   https://goerli.etherscan.io/address/${contractAddress}`);
  }
  
  console.log("\n2. Verify contract source code:");
  console.log(`   npx hardhat verify --network ${networkName} ${contractAddress}`);
  
  console.log("\n3. Update your frontend configuration:");
  console.log(`   Contract Address: ${contractAddress}`);
  console.log(`   Network ID: ${chainId}`);
  
  console.log("\n4. Test your contract:");
  console.log("   npm test");
  
  console.log("\n5. Start the frontend:");
  console.log("   npm run serve");

  // Display contract verification command
  console.log("\n🔍 Contract Verification Command:");
  console.log(`npx hardhat verify --network ${networkName} ${contractAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
