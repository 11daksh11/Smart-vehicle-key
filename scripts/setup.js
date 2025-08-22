const hre = require("hardhat");

async function main() {
  console.log("🔧 Setting up Smart Vehicle Key System...");
  
  // Check if we have the required environment variables
  if (!process.env.PRIVATE_KEY) {
    console.log("⚠️  Warning: PRIVATE_KEY not found in .env file");
    console.log("   Please add your private key to .env file for deployment");
  }
  
  if (!process.env.MUMBAI_RPC_URL) {
    console.log("⚠️  Warning: MUMBAI_RPC_URL not found in .env file");
    console.log("   Using default Mumbai RPC URL");
  }
  
  console.log("✅ Setup complete!");
  console.log("\n📋 Next steps:");
  console.log("1. Run 'npm run compile' to compile contracts");
  console.log("2. Run 'npm test' to run tests");
  console.log("3. Run 'npm run deploy:mumbai' to deploy to Mumbai testnet");
  console.log("4. Update frontend/app.js with deployed contract address");
  console.log("5. Serve frontend/index.html to test the application");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Setup failed:", error);
    process.exit(1);
  });
