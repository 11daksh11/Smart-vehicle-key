const { ethers } = require("hardhat");

async function main() {
    console.log("Testing contract functions...");
    
    // Get the signer
    const [signer] = await ethers.getSigners();
    console.log("Signer address:", signer.address);
    
    // Get the contract
    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    const VehicleKey = await ethers.getContractFactory("VehicleKey");
    const contract = VehicleKey.attach(contractAddress);
    
    try {
        // Test owner function
        console.log("\n1. Testing owner function...");
        const owner = await contract.owner();
        console.log("Owner:", owner);
        console.log("Owner type:", typeof owner);
        
        // Test vehicle state
        console.log("\n2. Testing vehicle state...");
        const vehicleState = await contract.getVehicleState();
        console.log("Vehicle state:", vehicleState.toString());
        
        // Test vehicle state string
        console.log("\n3. Testing vehicle state string...");
        const stateString = await contract.getVehicleStateString();
        console.log("Vehicle state string:", stateString);
        
        // Test authorization for owner
        console.log("\n4. Testing authorization for owner...");
        const isAuthorized = await contract.checkAuthorization(signer.address);
        console.log("Is authorized:", isAuthorized);
        
        // Test authorization for a different address
        console.log("\n5. Testing authorization for different address...");
        const otherAddress = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8";
        const otherAuthorized = await contract.checkAuthorization(otherAddress);
        console.log("Other address authorized:", otherAuthorized);
        
        console.log("\n✅ All tests completed successfully!");
        
    } catch (error) {
        console.error("❌ Error testing contract:", error);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    }); 