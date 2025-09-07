rve# 🚀 Deployment Guide

This guide will walk you through deploying the Smart Vehicle Key System to the Polygon Mumbai testnet.

## Prerequisites

1. **Node.js and npm** installed
2. **MetaMask** browser extension
3. **Test MATIC** for gas fees
4. **Private key** from your wallet

## Step 1: Environment Setup

### 1.1 Install Dependencies
```bash
npm install
```

### 1.2 Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` file:
```env
# Your wallet's private key (without 0x prefix)
PRIVATE_KEY=your_private_key_here

# Mumbai testnet RPC URL
MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com

# Polygonscan API key (optional, for contract verification)
POLYGONSCAN_API_KEY=your_polygonscan_api_key_here
```

### 1.3 Get Test MATIC
1. Go to [Polygon Faucet](https://faucet.polygon.technology/)
2. Select "Mumbai" network
3. Enter your wallet address
4. Request test MATIC

## Step 2: Compile Contracts

```bash
npm run compile
```

This will create the contract artifacts in the `artifacts/` directory.

## Step 3: Run Tests

```bash
npm test
```

Ensure all tests pass before deployment.

## Step 4: Deploy to Mumbai Testnet

```bash
npm run deploy:mumbai
```

The deployment script will:
1. Deploy the VehicleKey contract
2. Wait for confirmation
3. Display the contract address
4. Attempt to verify the contract on Polygonscan

### Expected Output:
```
🚗 Deploying Smart Vehicle Key Contract...
✅ VehicleKey deployed to: 0x1234567890123456789012345678901234567890
🔗 Contract address: 0x1234567890123456789012345678901234567890
📝 Owner address: 0xYourWalletAddress
⏳ Waiting for block confirmations...
✅ Contract verified on Etherscan
🎉 Deployment completed successfully!
```

## Step 5: Update Frontend Configuration

After successful deployment, update the contract address in `frontend/app.js`:

```javascript
// Replace with your deployed contract address
this.contractAddress = '0x1234567890123456789012345678901234567890';
```

## Step 6: Test the Application

### 6.1 Serve the Frontend
```bash
cd frontend
python3 -m http.server 3000
# or use any other static file server
```

### 6.2 Access the Application
1. Open `http://localhost:3000` in your browser
2. Connect your MetaMask wallet
3. Switch to Mumbai testnet (Chain ID: 80001)
4. Test the vehicle controls

## Step 7: Verify Contract on Polygonscan

1. Go to [Mumbai Polygonscan](https://mumbai.polygonscan.com/)
2. Search for your contract address
3. Verify the contract source code (if not done automatically)

## Troubleshooting

### Common Deployment Issues

1. **"Insufficient funds"**
   - Get more test MATIC from the faucet
   - Check your wallet balance

2. **"Nonce too low"**
   - Wait a few minutes and try again
   - Or reset your MetaMask account

3. **"Gas estimation failed"**
   - Check your RPC URL
   - Ensure you're on the correct network

4. **"Contract verification failed"**
   - This is optional and doesn't affect functionality
   - You can manually verify on Polygonscan

### Network Configuration

If Mumbai testnet is not available in MetaMask:

1. Open MetaMask
2. Go to Settings → Networks
3. Add network:
   - Network Name: Mumbai Testnet
   - RPC URL: https://rpc-mumbai.maticvigil.com
   - Chain ID: 80001
   - Currency Symbol: MATIC
   - Block Explorer: https://mumbai.polygonscan.com

## Production Deployment

For production deployment on Polygon mainnet:

1. Update `.env` with mainnet configuration:
```env
POLYGON_RPC_URL=https://polygon-rpc.com
```

2. Deploy to mainnet:
```bash
npm run deploy:polygon
```

3. Get real MATIC for gas fees

## Security Considerations

- Never share your private key
- Use a dedicated wallet for testing
- Test thoroughly on testnet before mainnet
- Consider security audits for production use

## Support

If you encounter issues:
1. Check the troubleshooting section
2. Review the error messages
3. Ensure all prerequisites are met
4. Create an issue in the repository
