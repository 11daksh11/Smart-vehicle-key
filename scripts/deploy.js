const hre = require("hardhat");

async function main() {
  console.log("🚗 Deploying Smart Vehicle Key Contract...");

  // Get the contract factory
  const VehicleKey = await hre.ethers.getContractFactory("VehicleKey");
  
  // Deploy the contract
  const vehicleKey = await VehicleKey.deploy();
  
  // Wait for deployment to finish
  await vehicleKey.waitForDeployment();
  
  const address = await vehicleKey.getAddress();
  
  console.log("✅ VehicleKey deployed to:", address);
  console.log("🔗 Contract address:", address);
  console.log("📝 Owner address:", await vehicleKey.owner());
  
  // Verify the contract on Etherscan (if not on localhost)
  if (hre.network.name !== "localhost" && hre.network.name !== "hardhat") {
    console.log("⏳ Waiting for block confirmations...");
    await vehicleKey.deploymentTransaction().wait(6);
    
    try {
      await hre.run("verify:verify", {
        address: address,
        constructorArguments: [],
      });
      console.log("✅ Contract verified on Etherscan");
    } catch (error) {
      console.log("⚠️  Contract verification failed:", error.message);
    }
  }
  
  console.log("\n🎉 Deployment completed successfully!");
  console.log("📋 Next steps:");
  console.log("1. Update your .env file with the contract address");
  console.log("2. Run 'npm run frontend' to start the frontend");
  console.log("3. Connect your wallet and test the vehicle controls");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
