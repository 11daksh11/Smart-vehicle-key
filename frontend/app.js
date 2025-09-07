// Smart Vehicle Key System Frontend
class VehicleKeyApp {
    constructor() {
        this.provider = null;
        this.signer = null;
        this.contract = null;
        this.contractAddress = null;
        this.userAddress = null;
        this.isAuthorized = false;
        this.vehicleState = 0; // 0: LOCKED, 1: UNLOCKED, 2: STARTED, 3: RUNNING
        
        // Contract ABI - Auto-generated from compiled contract
        this.contractABI = window.CONTRACT_ABI || [
            "function authorizeUser(address user, uint8 role, uint256 duration)",
            "function authorizedUsers(address ) returns (bool, uint256, uint256, uint8)",
            "function checkAuthorization(address user) returns (bool)",
            "function emergencyStop()",
            "function getUserDetails(address user) returns (tuple)",
            "function getVehicleState() returns (uint8)",
            "function getVehicleStateString() returns (string)",
            "function isAuthorized(address ) returns (bool)",
            "function lockVehicle()",
            "function owner() returns (address)",
            "function renounceOwnership()",
            "function revokeUser(address user)",
            "function startVehicle()",
            "function stopVehicle()",
            "function transferOwnership(address newOwner)",
            "function unlockVehicle()",
            "function vehicleState() returns (uint8)"
        ];
        
        this.init();
    }
    
    async init() {
        console.log('Initializing app...');
        this.setupEventListeners();
        console.log('Event listeners set up');
        this.updateUI();
        
        // Check if MetaMask is installed
        if (typeof window.ethereum !== 'undefined') {
            console.log('MetaMask detected');
            this.showNotification('MetaMask detected! Click "Connect Wallet" to get started.', 'info');
        } else {
            console.log('MetaMask not detected');
            this.showNotification('Please install MetaMask to use this application.', 'error');
        }
    }
    
    setupEventListeners() {
        // Wallet connection
        document.getElementById('connectWallet').addEventListener('click', () => this.connectWallet());
        
        // Vehicle controls
        document.getElementById('unlockBtn').addEventListener('click', () => this.unlockVehicle());
        document.getElementById('lockBtn').addEventListener('click', () => this.lockVehicle());
        document.getElementById('startBtn').addEventListener('click', () => this.startVehicle());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopVehicle());
        document.getElementById('emergencyBtn').addEventListener('click', () => this.emergencyStop());
        
        // Authorization management
        document.getElementById('authorizeBtn').addEventListener('click', () => this.authorizeUser());
        document.getElementById('revokeBtn').addEventListener('click', () => this.revokeUser());
        
        // Listen for account changes
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length > 0) {
                    this.userAddress = accounts[0];
                    this.updateUI();
                    this.checkAuthorization();
                } else {
                    this.disconnectWallet();
                }
            });
            
            window.ethereum.on('chainChanged', () => {
                window.location.reload();
            });
        }
    }
    
    async connectWallet() {
        try {
            console.log('Connect wallet clicked');
            if (typeof window.ethereum === 'undefined') {
                console.log('MetaMask not detected');
                this.showNotification('Please install MetaMask!', 'error');
                return;
            }
            
            // Check current chain ID first
            const chainId = await window.ethereum.request({ method: 'eth_chainId' });
            console.log('Current chain ID from MetaMask:', chainId, 'Expected: 0x539 (1337)');
            
            console.log('MetaMask detected, requesting accounts...');
            // Request account access
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            console.log('Accounts received:', accounts);
            this.userAddress = accounts[0];
            
            // Create provider and signer
            this.provider = new ethers.providers.Web3Provider(window.ethereum);
            this.signer = this.provider.getSigner();
            
            // Get network info
            const network = await this.provider.getNetwork();
            console.log('Detected network:', network);
            console.log('Chain ID:', network.chainId);
            document.getElementById('networkInfo').textContent = `Chain ID: ${network.chainId}`;
            
            // Check if we're on the correct network
            if (network.chainId !== 1337) {
                console.error('Wrong network! Expected Chain ID 1337, got:', network.chainId);
                console.log('Current network object:', network);
                this.showNotification('Please switch to Hardhat Local network (Chain ID: 1337)', 'error');
                
                // Try to request network switch
                try {
                    await window.ethereum.request({
                        method: 'wallet_switchEthereumChain',
                        params: [{ chainId: '0x539' }], // 1337 in hex
                    });
                } catch (switchError) {
                    console.log('Network switch failed:', switchError);
                }
                return;
            }
            
            // For demo purposes, use a placeholder contract address
            // In production, this should be your deployed contract address
            this.contractAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3'; // Local deployment address
            console.log('Using contract address:', this.contractAddress);
            document.getElementById('contractAddress').textContent = this.contractAddress;
            
            // Create contract instance
            this.contract = new ethers.Contract(this.contractAddress, this.contractABI, this.signer);
            console.log('Contract instance created:', this.contract);
            
            this.showNotification('Wallet connected successfully!', 'success');
            this.updateUI();
            this.checkAuthorization();
            
        } catch (error) {
            console.error('Error connecting wallet:', error);
            this.showNotification('Failed to connect wallet: ' + error.message, 'error');
        }
    }
    
    disconnectWallet() {
        this.provider = null;
        this.signer = null;
        this.contract = null;
        this.userAddress = null;
        this.isAuthorized = false;
        this.updateUI();
        this.showNotification('Wallet disconnected', 'info');
    }
    
    async checkAuthorization() {
        if (!this.contract || !this.userAddress) return;
        
        try {
            // First check if user is the owner
            console.log('Checking owner...');
            console.log('Contract address:', this.contractAddress);
            console.log('User address:', this.userAddress);
            console.log('Contract instance:', this.contract);
            const owner = await this.contract.owner();
            console.log('Owner result:', owner, 'Type:', typeof owner);
            const ownerAddress = typeof owner === 'string' ? owner : owner.toString();
            console.log('Owner address:', ownerAddress);
            console.log('User address:', this.userAddress);
            
            if (this.userAddress.toLowerCase() === ownerAddress.toLowerCase()) {
                console.log('User is owner!');
                this.isAuthorized = true;
                document.getElementById('userRole').textContent = 'Owner';
                document.getElementById('authPanel').style.display = 'block';
                this.updateUI();
                return;
            }
            
            // Then check authorization for non-owners
            console.log('Checking authorization for non-owner...');
            this.isAuthorized = await this.contract.checkAuthorization(this.userAddress);
            console.log('Authorization result:', this.isAuthorized);
            
            if (this.isAuthorized) {
                try {
                    const userDetails = await this.contract.getUserDetails(this.userAddress);
                    const roles = ['Owner', 'Primary Driver', 'Secondary Driver', 'Temporary Driver'];
                    document.getElementById('userRole').textContent = roles[userDetails.role] || 'Unknown';
                    
                    // Show authorization panel for owners and primary drivers
                    if (userDetails.role <= 1) {
                        document.getElementById('authPanel').style.display = 'block';
                    }
                } catch (detailsError) {
                    console.error('Error getting user details:', detailsError);
                    // Still show as authorized if checkAuthorization succeeded
                    document.getElementById('userRole').textContent = 'Authorized User';
                }
            } else {
                document.getElementById('userRole').textContent = 'Not Authorized';
                document.getElementById('authPanel').style.display = 'none';
            }
            
            this.updateUI();
        } catch (error) {
            console.error('Error checking authorization:', error);
            this.isAuthorized = false;
            document.getElementById('userRole').textContent = 'Error';
            this.updateUI();
        }
    }
    
    async getVehicleState() {
        if (!this.contract) return;
        
        try {
            this.vehicleState = await this.contract.getVehicleState();
            const stateString = await this.contract.getVehicleStateString();
            this.updateVehicleStatus(stateString);
        } catch (error) {
            console.error('Error getting vehicle state:', error);
        }
    }
    
    updateVehicleStatus(state) {
        const statusIndicator = document.getElementById('statusIndicator');
        const statusText = document.getElementById('statusText');
        const statusDescription = document.getElementById('statusDescription');
        
        // Remove all classes
        statusIndicator.className = 'status-indicator';
        
        switch (state) {
            case 'LOCKED':
                statusIndicator.classList.add('locked');
                statusText.textContent = 'Vehicle Locked';
                statusDescription.textContent = 'Vehicle is securely locked';
                break;
            case 'UNLOCKED':
                statusIndicator.classList.add('unlocked');
                statusText.textContent = 'Vehicle Unlocked';
                statusDescription.textContent = 'Vehicle is unlocked and ready to start';
                break;
            case 'STARTED':
                statusIndicator.classList.add('started');
                statusText.textContent = 'Vehicle Started';
                statusDescription.textContent = 'Engine is running';
                break;
            case 'RUNNING':
                statusIndicator.classList.add('running');
                statusText.textContent = 'Vehicle Running';
                statusDescription.textContent = 'Vehicle is in motion';
                break;
        }
        
        this.updateControlButtons();
    }
    
    updateControlButtons() {
        const unlockBtn = document.getElementById('unlockBtn');
        const lockBtn = document.getElementById('lockBtn');
        const startBtn = document.getElementById('startBtn');
        const stopBtn = document.getElementById('stopBtn');
        const emergencyBtn = document.getElementById('emergencyBtn');
        
        // Reset all buttons
        [unlockBtn, lockBtn, startBtn, stopBtn, emergencyBtn].forEach(btn => {
            btn.disabled = true;
        });
        
        if (!this.isAuthorized) return;
        
        // Enable buttons based on vehicle state
        switch (this.vehicleState) {
            case 0: // LOCKED
                unlockBtn.disabled = false;
                break;
            case 1: // UNLOCKED
                lockBtn.disabled = false;
                startBtn.disabled = false;
                break;
            case 2: // STARTED
            case 3: // RUNNING
                lockBtn.disabled = false;
                stopBtn.disabled = false;
                emergencyBtn.disabled = false;
                break;
        }
    }
    
    updateUI() {
        const walletInfo = document.getElementById('walletInfo');
        const controls = document.getElementById('controls');
        const authPanel = document.getElementById('authPanel');
        
        if (this.userAddress) {
            walletInfo.innerHTML = `
                <div class="wallet-connected">
                    <span>${this.userAddress.substring(0, 6)}...${this.userAddress.substring(38)}</span>
                    <button onclick="app.disconnectWallet()" class="btn btn-danger">
                        <i class="fas fa-sign-out-alt"></i>
                        Disconnect
                    </button>
                </div>
            `;
            
            if (this.isAuthorized) {
                controls.style.display = 'block';
                this.getVehicleState();
            } else {
                controls.style.display = 'none';
                authPanel.style.display = 'none';
            }
        } else {
            walletInfo.innerHTML = `
                <button id="connectWallet" class="btn btn-primary">
                    <i class="fas fa-wallet"></i>
                    Connect Wallet
                </button>
            `;
            controls.style.display = 'none';
            authPanel.style.display = 'none';
            
            // Re-attach event listener
            document.getElementById('connectWallet').addEventListener('click', () => this.connectWallet());
        }
    }
    
    async unlockVehicle() {
        if (!this.contract) return;
        
        try {
            this.showNotification('Unlocking vehicle...', 'info');
            const tx = await this.contract.unlockVehicle();
            await tx.wait();
            this.showNotification('Vehicle unlocked successfully!', 'success');
            this.getVehicleState();
        } catch (error) {
            console.error('Error unlocking vehicle:', error);
            this.showNotification('Failed to unlock vehicle: ' + error.message, 'error');
        }
    }
    
    async lockVehicle() {
        if (!this.contract) return;
        
        try {
            this.showNotification('Locking vehicle...', 'info');
            const tx = await this.contract.lockVehicle();
            await tx.wait();
            this.showNotification('Vehicle locked successfully!', 'success');
            this.getVehicleState();
        } catch (error) {
            console.error('Error locking vehicle:', error);
            this.showNotification('Failed to lock vehicle: ' + error.message, 'error');
        }
    }
    
    async startVehicle() {
        if (!this.contract) return;
        
        try {
            this.showNotification('Starting vehicle...', 'info');
            const tx = await this.contract.startVehicle();
            await tx.wait();
            this.showNotification('Vehicle started successfully!', 'success');
            this.getVehicleState();
        } catch (error) {
            console.error('Error starting vehicle:', error);
            this.showNotification('Failed to start vehicle: ' + error.message, 'error');
        }
    }
    
    async stopVehicle() {
        if (!this.contract) return;
        
        try {
            this.showNotification('Stopping vehicle...', 'info');
            const tx = await this.contract.stopVehicle();
            await tx.wait();
            this.showNotification('Vehicle stopped successfully!', 'success');
            this.getVehicleState();
        } catch (error) {
            console.error('Error stopping vehicle:', error);
            this.showNotification('Failed to stop vehicle: ' + error.message, 'error');
        }
    }
    
    async emergencyStop() {
        if (!this.contract) return;
        
        try {
            this.showNotification('Emergency stop activated!', 'error');
            const tx = await this.contract.emergencyStop();
            await tx.wait();
            this.showNotification('Emergency stop completed!', 'success');
            this.getVehicleState();
        } catch (error) {
            console.error('Error emergency stop:', error);
            this.showNotification('Failed to emergency stop: ' + error.message, 'error');
        }
    }
    
    async authorizeUser() {
        if (!this.contract) return;
        
        const userAddress = document.getElementById('userAddress').value;
        const role = parseInt(document.getElementById('userRole').value);
        const duration = parseInt(document.getElementById('duration').value);
        
        if (!userAddress || !ethers.utils.isAddress(userAddress)) {
            this.showNotification('Please enter a valid address', 'error');
            return;
        }
        
        try {
            this.showNotification('Authorizing user...', 'info');
            const tx = await this.contract.authorizeUser(userAddress, role, duration);
            await tx.wait();
            this.showNotification('User authorized successfully!', 'success');
            document.getElementById('userAddress').value = '';
        } catch (error) {
            console.error('Error authorizing user:', error);
            this.showNotification('Failed to authorize user: ' + error.message, 'error');
        }
    }
    
    async revokeUser() {
        if (!this.contract) return;
        
        const userAddress = document.getElementById('userAddress').value;
        
        if (!userAddress || !ethers.utils.isAddress(userAddress)) {
            this.showNotification('Please enter a valid address', 'error');
            return;
        }
        
        try {
            this.showNotification('Revoking user...', 'info');
            const tx = await this.contract.revokeUser(userAddress);
            await tx.wait();
            this.showNotification('User revoked successfully!', 'success');
            document.getElementById('userAddress').value = '';
        } catch (error) {
            console.error('Error revoking user:', error);
            this.showNotification('Failed to revoke user: ' + error.message, 'error');
        }
    }
    
    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }
}

// Initialize the app when the page loads
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new VehicleKeyApp();
});
