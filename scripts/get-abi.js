const fs = require('fs');
const path = require('path');

// Read the compiled contract artifact
const artifactPath = path.join(__dirname, '../artifacts/contracts/VehicleKey.sol/VehicleKey.json');
const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));

// Extract the full ABI (not just function signatures)
const fullABI = artifact.abi;

console.log('// Auto-generated ABI from compiled contract');
console.log('const CONTRACT_ABI = ', JSON.stringify(fullABI, null, 2), ';');

// Save to a file
const outputPath = path.join(__dirname, '../frontend/contract-abi.js');
const output = `// Auto-generated ABI from compiled contract
const CONTRACT_ABI = ${JSON.stringify(fullABI, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONTRACT_ABI;
} else if (typeof window !== 'undefined') {
    window.CONTRACT_ABI = CONTRACT_ABI;
}
`;

fs.writeFileSync(outputPath, output);
console.log(`\nABI saved to: ${outputPath}`); 