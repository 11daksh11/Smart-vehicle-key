// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

/**
 * @title VehicleKey
 * @dev Smart contract for managing vehicle access using wallet-based keys
 */
contract VehicleKey is Ownable, ReentrancyGuard {
    using ECDSA for bytes32;

    // Vehicle state
    enum VehicleState { LOCKED, UNLOCKED, STARTED, RUNNING }
    
    struct AuthorizedUser {
        bool isAuthorized;
        uint256 authorizedAt;
        uint256 expiresAt;
        UserRole role;
    }
    
    enum UserRole { OWNER, PRIMARY_DRIVER, SECONDARY_DRIVER, TEMPORARY_DRIVER }
    
    // State variables
    VehicleState public vehicleState;
    mapping(address => AuthorizedUser) public authorizedUsers;
    mapping(address => bool) public isAuthorized;
    
    // Events
    event UserAuthorized(address indexed user, UserRole role, uint256 expiresAt);
    event UserRevoked(address indexed user);
    event VehicleUnlocked(address indexed user);
    event VehicleLocked(address indexed user);
    event VehicleStarted(address indexed user);
    event VehicleStopped(address indexed user);
    event EmergencyStop(address indexed user);
    
    // Modifiers
    modifier onlyAuthorized() {
        require(isAuthorized[msg.sender], "VehicleKey: Not authorized");
        require(authorizedUsers[msg.sender].isAuthorized, "VehicleKey: Authorization expired");
        require(block.timestamp <= authorizedUsers[msg.sender].expiresAt, "VehicleKey: Authorization expired");
        _;
    }
    
    modifier onlyOwnerOrPrimary() {
        require(
            msg.sender == owner() || 
            (isAuthorized[msg.sender] && authorizedUsers[msg.sender].role == UserRole.PRIMARY_DRIVER),
            "VehicleKey: Only owner or primary driver"
        );
        _;
    }
    
    constructor() Ownable(msg.sender) {
        vehicleState = VehicleState.LOCKED;
        // Owner is automatically authorized
        authorizedUsers[msg.sender] = AuthorizedUser({
            isAuthorized: true,
            authorizedAt: block.timestamp,
            expiresAt: type(uint256).max,
            role: UserRole.OWNER
        });
        isAuthorized[msg.sender] = true;
    }
    
    /**
     * @dev Authorize a user to access the vehicle
     * @param user Address of the user to authorize
     * @param role Role assigned to the user
     * @param duration Duration of authorization in seconds (0 for permanent)
     */
    function authorizeUser(
        address user,
        UserRole role,
        uint256 duration
    ) external onlyOwnerOrPrimary {
        require(user != address(0), "VehicleKey: Invalid user address");
        require(role != UserRole.OWNER, "VehicleKey: Cannot assign owner role");
        
        uint256 expiresAt = duration == 0 ? type(uint256).max : block.timestamp + duration;
        
        authorizedUsers[user] = AuthorizedUser({
            isAuthorized: true,
            authorizedAt: block.timestamp,
            expiresAt: expiresAt,
            role: role
        });
        isAuthorized[user] = true;
        
        emit UserAuthorized(user, role, expiresAt);
    }
    
    /**
     * @dev Revoke user authorization
     * @param user Address of the user to revoke
     */
    function revokeUser(address user) external onlyOwnerOrPrimary {
        require(user != owner(), "VehicleKey: Cannot revoke owner");
        
        authorizedUsers[user].isAuthorized = false;
        isAuthorized[user] = false;
        
        emit UserRevoked(user);
    }
    
    /**
     * @dev Unlock the vehicle
     */
    function unlockVehicle() external onlyAuthorized nonReentrant {
        require(vehicleState == VehicleState.LOCKED, "VehicleKey: Vehicle not locked");
        
        vehicleState = VehicleState.UNLOCKED;
        emit VehicleUnlocked(msg.sender);
    }
    
    /**
     * @dev Lock the vehicle
     */
    function lockVehicle() external onlyAuthorized nonReentrant {
        require(vehicleState == VehicleState.UNLOCKED, "VehicleKey: Vehicle not unlocked");
        
        vehicleState = VehicleState.LOCKED;
        emit VehicleLocked(msg.sender);
    }
    
    /**
     * @dev Start the vehicle
     */
    function startVehicle() external onlyAuthorized nonReentrant {
        require(vehicleState == VehicleState.UNLOCKED, "VehicleKey: Vehicle must be unlocked first");
        
        vehicleState = VehicleState.STARTED;
        emit VehicleStarted(msg.sender);
    }
    
    /**
     * @dev Stop the vehicle
     */
    function stopVehicle() external onlyAuthorized nonReentrant {
        require(vehicleState == VehicleState.STARTED || vehicleState == VehicleState.RUNNING, "VehicleKey: Vehicle not started");
        
        vehicleState = VehicleState.UNLOCKED;
        emit VehicleStopped(msg.sender);
    }
    
    /**
     * @dev Emergency stop function - can be called by any authorized user
     */
    function emergencyStop() external onlyAuthorized nonReentrant {
        require(vehicleState == VehicleState.STARTED || vehicleState == VehicleState.RUNNING, "VehicleKey: Vehicle not running");
        
        vehicleState = VehicleState.LOCKED;
        emit EmergencyStop(msg.sender);
    }
    
    /**
     * @dev Check if a user is authorized
     * @param user Address to check
     * @return bool True if user is authorized
     */
    function checkAuthorization(address user) external view returns (bool) {
        if (!isAuthorized[user] || !authorizedUsers[user].isAuthorized) {
            return false;
        }
        return block.timestamp <= authorizedUsers[user].expiresAt;
    }
    
    /**
     * @dev Get user authorization details
     * @param user Address of the user
     * @return AuthorizedUser struct with user details
     */
    function getUserDetails(address user) external view returns (AuthorizedUser memory) {
        return authorizedUsers[user];
    }
    
    /**
     * @dev Get current vehicle state
     * @return VehicleState Current state of the vehicle
     */
    function getVehicleState() external view returns (VehicleState) {
        return vehicleState;
    }
    
    /**
     * @dev Get vehicle state as string
     * @return string Current state as readable string
     */
    function getVehicleStateString() external view returns (string memory) {
        if (vehicleState == VehicleState.LOCKED) return "LOCKED";
        if (vehicleState == VehicleState.UNLOCKED) return "UNLOCKED";
        if (vehicleState == VehicleState.STARTED) return "STARTED";
        if (vehicleState == VehicleState.RUNNING) return "RUNNING";
        return "UNKNOWN";
    }
}
