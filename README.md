# 🚗 Smart Vehicle Key System

A blockchain-based vehicle access control system that allows users to use their cryptocurrency wallets as digital keys to unlock, start, and control vehicles through smart contracts.

## �� Features

- **Wallet-based Authentication**: Use MetaMask or any Web3 wallet as your vehicle key
- **Role-based Access Control**: Different permission levels (Owner, Primary Driver, Secondary Driver, Temporary Driver)
- **Time-bound Access**: Set expiration times for temporary access
- **Real-time Vehicle Status**: Visual indicators for vehicle state (Locked, Unlocked, Started, Running)
- **Emergency Stop**: Quick emergency stop functionality
- **User Management**: Authorize and revoke access for multiple users
- **Gas Optimization**: Efficient smart contract design to minimize transaction costs

## 🏗️ Architecture

### Smart Contract (`VehicleKey.sol`)
- **Ownership Management**: Secure ownership transfer and control
- **Authorization System**: Multi-level user authorization with role-based permissions
- **Vehicle State Management**: Track vehicle states (Locked → Unlocked → Started → Running)
- **Security Features**: Reentrancy protection, access control modifiers
- **Event Logging**: Comprehensive event system for tracking all actions

### Frontend Application
- **Modern UI**: Beautiful, responsive design with real-time status updates
- **Wallet Integration**: Seamless MetaMask integration
- **Interactive Controls**: Intuitive vehicle control buttons
- **Authorization Panel**: Easy user management interface
- **Real-time Updates**: Live status updates and notifications

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MetaMask browser extension
- Some test ETH/MATIC for gas fees

### 1. Clone and Setup
```bash
git clone <repository-url>
cd smart-vehicle-key
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
# Network RPC URLs
MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
POLYGON_RPC_URL=https://polygon-rpc.com

# Private key for deployment (without 0x prefix)
PRIVATE_KEY=your_private_key_here

# API Keys
POLYGONSCAN_API_KEY=your_polygonscan_api_key_here
```

### 3. Compile Smart Contracts
```bash
npm run compile
```

### 4. Deploy to Mumbai Testnet
```bash
npm run deploy:mumbai
```

### 5. Update Frontend Configuration
After deployment, update the contract address in `frontend/app.js`:
```javascript
this.contractAddress = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
```

### 6. Start Frontend
```bash
# Serve the frontend (you can use any static file server)
cd frontend
python3 -m http.server 3000  # or use any other server
```

Open `http://localhost:3000` in your browser.

## 📋 Usage Guide

### Connecting Your Wallet
1. Install MetaMask browser extension
2. Create or import a wallet
3. Switch to Mumbai testnet (Chain ID: 80001)
4. Get some test MATIC from [Mumbai Faucet](https://faucet.polygon.technology/)
5. Click "Connect Wallet" in the application

### Vehicle Controls
- **Unlock**: Unlock the vehicle (requires authorization)
- **Lock**: Lock the vehicle
- **Start**: Start the vehicle engine (must be unlocked first)
- **Stop**: Stop the vehicle engine
- **Emergency Stop**: Immediately stop and lock the vehicle

### User Management (Owner/Primary Driver Only)
- **Authorize User**: Grant access to a new wallet address
- **Revoke User**: Remove access from a wallet address
- **Set Duration**: Configure time-limited access (0 for permanent)

## 🔧 Development

### Running Tests
```bash
npm test
```

### Local Development
```bash
# Start local Hardhat node
npm run node

# Deploy to local network
npm run deploy:local

# Run tests
npm test
```

### Contract Verification
After deployment, verify your contract on Polygonscan:
```bash
npx hardhat verify --network mumbai DEPLOYED_CONTRACT_ADDRESS
```

## 🔒 Security Features

### Smart Contract Security
- **Access Control**: Only authorized users can control the vehicle
- **Reentrancy Protection**: Prevents reentrancy attacks
- **Role-based Permissions**: Different access levels for different users
- **Time-bound Access**: Automatic expiration of temporary access
- **Emergency Stop**: Quick response to security threats

### Frontend Security
- **Wallet Signature Verification**: All transactions require wallet approval
- **Input Validation**: Proper validation of user inputs
- **Error Handling**: Comprehensive error handling and user feedback

## 🌐 Network Support

- **Mumbai Testnet**: Recommended for testing (Chain ID: 80001)
- **Polygon Mainnet**: Production deployment (Chain ID: 137)
- **Local Development**: Hardhat local network (Chain ID: 1337)

## 📊 Gas Optimization

The smart contract is optimized for gas efficiency:
- Efficient storage patterns
- Minimal state changes
- Optimized function calls
- Batch operations where possible

## 🐛 Troubleshooting

### Common Issues

1. **"MetaMask not detected"**
   - Install MetaMask browser extension
   - Ensure MetaMask is unlocked

2. **"Wrong network"**
   - Switch to Mumbai testnet in MetaMask
   - Add Mumbai network if not available

3. **"Insufficient funds"**
   - Get test MATIC from [Mumbai Faucet](https://faucet.polygon.technology/)

4. **"Transaction failed"**
   - Check gas settings in MetaMask
   - Ensure you have sufficient MATIC for gas fees

### Debug Mode
Enable debug logging in the browser console for detailed error information.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenZeppelin for secure smart contract libraries
- Ethers.js for Web3 integration
- Polygon for scalable blockchain infrastructure
- MetaMask for wallet integration

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the documentation

---

**⚠️ Disclaimer**: This is a demonstration project. For production use, conduct thorough security audits and testing.
