# 🌐 Testnet Deployment Guide

This guide will help you deploy your Smart Vehicle Key System to various testnets for testing and development.

## 🚀 Quick Start

### 1. Setup Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
nano .env
```

### 2. Configure Your Environment
Edit `.env` file with your details:
```env
# Your wallet private key (without 0x prefix)
PRIVATE_KEY=your_private_key_here

# Mumbai Testnet (Recommended)
MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
POLYGONSCAN_API_KEY=your_polygonscan_api_key_here

# Sepolia Testnet (Ethereum)
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

### 3. Check Testnet Setup
```bash
npm run setup:testnet
```

### 4. Deploy to Testnet
```bash
# Deploy to Mumbai (Recommended)
npm run deploy:mumbai

# Or use the interactive deployer
npm run deploy:testnet
```

## 🌐 Supported Testnets

### 1. Mumbai Testnet (Polygon) - **Recommended**
- **Chain ID**: 80001
- **Currency**: MATIC
- **RPC URL**: https://rpc-mumbai.maticvigil.com
- **Explorer**: https://mumbai.polygonscan.com
- **Faucet**: https://faucet.polygon.technology/
- **Gas Price**: ~20 gwei

**Why Mumbai?**
- Fast and cheap transactions
- Reliable network
- Good for testing Polygon features
- Easy to get test tokens

### 2. Sepolia Testnet (Ethereum)
- **Chain ID**: 11155111
- **Currency**: ETH
- **RPC URL**: https://sepolia.infura.io/v3/YOUR_INFURA_KEY
- **Explorer**: https://sepolia.etherscan.io
- **Faucet**: https://sepoliafaucet.com/
- **Gas Price**: ~20 gwei

**Why Sepolia?**
- Latest Ethereum testnet
- Most reliable Ethereum testnet
- Good for testing Ethereum features

### 3. Goerli Testnet (Ethereum) - Deprecated
- **Chain ID**: 5
- **Currency**: ETH
- **RPC URL**: https://goerli.infura.io/v3/YOUR_INFURA_KEY
- **Explorer**: https://goerli.etherscan.io
- **Faucet**: https://goerli.etherscan.io/faucet
- **Gas Price**: ~20 gwei

**Note**: Goerli is deprecated but still works for testing.

## 🔧 Deployment Commands

### Basic Deployment
```bash
# Mumbai Testnet
npm run deploy:mumbai

# Sepolia Testnet
npm run deploy:sepolia

# Goerli Testnet
npm run deploy:goerli

# Polygon Mainnet
npm run deploy:polygon
```

### Interactive Deployment
```bash
# Use the interactive deployer
npm run deploy:testnet
```

### Contract Verification
```bash
# Verify on Mumbai
npx hardhat verify --network mumbai <CONTRACT_ADDRESS>

# Verify on Sepolia
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>

# Verify on Polygon
npx hardhat verify --network polygon <CONTRACT_ADDRESS>
```

## 💰 Getting Test Tokens

### Mumbai Testnet (MATIC)
1. Visit: https://faucet.polygon.technology/
2. Enter your wallet address
3. Select "Mumbai" network
4. Request test MATIC

### Sepolia Testnet (ETH)
1. Visit: https://sepoliafaucet.com/
2. Enter your wallet address
3. Complete any required verification
4. Request test ETH

### Goerli Testnet (ETH) - Deprecated
1. Visit: https://goerli.etherscan.io/faucet
2. Enter your wallet address
3. Request test ETH

## 🔍 Contract Verification

After deployment, verify your contract source code:

```bash
# For Mumbai
npx hardhat verify --network mumbai <CONTRACT_ADDRESS>

# For Sepolia
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>

# For Polygon
npx hardhat verify --network polygon <CONTRACT_ADDRESS>
```

## 🌐 Frontend Configuration

After deployment, update your frontend with:

1. **Contract Address**: From deployment output
2. **Network ID**: Chain ID of the testnet
3. **RPC URL**: For MetaMask connection

### MetaMask Network Configuration

**Mumbai Testnet:**
- Network Name: `Mumbai Testnet`
- RPC URL: `https://rpc-mumbai.maticvigil.com`
- Chain ID: `80001`
- Currency Symbol: `MATIC`
- Block Explorer: `https://mumbai.polygonscan.com`

**Sepolia Testnet:**
- Network Name: `Sepolia Testnet`
- RPC URL: `https://sepolia.infura.io/v3/YOUR_INFURA_KEY`
- Chain ID: `11155111`
- Currency Symbol: `ETH`
- Block Explorer: `https://sepolia.etherscan.io`

## 🧪 Testing Your Deployment

### 1. Check Contract on Explorer
Visit the block explorer and verify:
- Contract is deployed
- Source code is verified
- Contract owner is correct

### 2. Test with Frontend
1. Start frontend: `npm run serve`
2. Connect MetaMask to the correct testnet
3. Import the deployer account or connect your wallet
4. Test all contract functions

### 3. Run Tests
```bash
# Run all tests
npm test

# Run tests on specific network
npx hardhat test --network mumbai
```

## 🐛 Troubleshooting

### Common Issues

1. **"Insufficient funds"**
   - Get test tokens from the faucet
   - Check your wallet balance

2. **"Network not found"**
   - Add the testnet to MetaMask
   - Check RPC URL and Chain ID

3. **"Contract verification failed"**
   - Check API key is correct
   - Ensure contract is deployed
   - Try verification again

4. **"Transaction failed"**
   - Check gas settings
   - Ensure sufficient balance
   - Try increasing gas limit

### Debug Commands

```bash
# Check network connection
npx hardhat console --network mumbai

# Check account balance
npx hardhat run scripts/check-balance.js --network mumbai

# Check contract deployment
npx hardhat run scripts/check-contract.js --network mumbai
```

## 📊 Gas Optimization

### Mumbai Testnet
- Gas Price: 20 gwei
- Gas Limit: ~2,000,000
- Typical Cost: ~0.01 MATIC

### Sepolia Testnet
- Gas Price: 20 gwei
- Gas Limit: ~2,000,000
- Typical Cost: ~0.01 ETH

## 🔒 Security Notes

- **Never commit private keys** to version control
- **Use testnet only** for development and testing
- **Test thoroughly** before mainnet deployment
- **Keep API keys secure** and don't share them

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review the deployment logs
3. Check network status
4. Verify your configuration

---

**Happy Testing! 🚗✨**
