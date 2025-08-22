# ⚡ Quick Start Guide

Get your Smart Vehicle Key System running in 5 minutes!

## 🚀 Super Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env with your private key and RPC URLs
```

### 3. Compile Contracts
```bash
npm run compile
```

### 4. Deploy to Mumbai Testnet
```bash
npm run deploy:mumbai
```

### 5. Start Frontend
```bash
npm run serve
```

### 6. Open Browser
Navigate to `http://localhost:3000`

## 🎯 What You'll Get

✅ **Smart Contract**: Secure vehicle access control  
✅ **Frontend**: Beautiful, responsive UI  
✅ **Wallet Integration**: MetaMask support  
✅ **Role Management**: Multi-user authorization  
✅ **Real-time Status**: Live vehicle state updates  

## �� Key Features

- **Unlock/Lock**: Control vehicle access
- **Start/Stop**: Engine control
- **Emergency Stop**: Quick safety response
- **User Management**: Authorize/revoke access
- **Time-bound Access**: Temporary permissions

## 📱 How to Use

1. **Connect Wallet**: Click "Connect Wallet" and approve in MetaMask
2. **Control Vehicle**: Use the control buttons based on current state
3. **Manage Users**: Add/remove authorized users (owner only)
4. **Monitor Status**: Real-time vehicle state indicators

## 🛠️ Development

```bash
# Run tests
npm test

# Local development
npm run node
npm run deploy:local

# Compile contracts
npm run compile
```

## 🌐 Networks

- **Mumbai Testnet**: Testing (Chain ID: 80001)
- **Polygon Mainnet**: Production (Chain ID: 137)
- **Local**: Development (Chain ID: 1337)

## 💡 Tips

- Get test MATIC from [Polygon Faucet](https://faucet.polygon.technology/)
- Switch to Mumbai testnet in MetaMask
- Keep your private key secure
- Test thoroughly before mainnet deployment

## 🆘 Need Help?

- Check [README.md](README.md) for detailed documentation
- Review [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for deployment steps
- Run `npm run setup` for environment check

---

**Ready to revolutionize vehicle access control? Let's go! 🚗✨**
