// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function decimals() external view returns (uint8);
}

contract Faucet {
    mapping(address => mapping(address => uint256)) public lastClaim;
    uint256 public constant COOLDOWN = 24 hours;
    uint256 public constant CLAIM_AMOUNT_UNITS = 100;

    event Claimed(address indexed user, address indexed token, uint256 amount);

    function claim(address token) external {
        require(block.timestamp >= lastClaim[msg.sender][token] + COOLDOWN, "Wait 24h between claims");
        
        uint8 decimals = 18;
        try IERC20(token).decimals() returns (uint8 d) {
            decimals = d;
        } catch {}

        uint256 amount = CLAIM_AMOUNT_UNITS * (10 ** uint256(decimals));
        
        lastClaim[msg.sender][token] = block.timestamp;
        require(IERC20(token).transfer(msg.sender, amount), "Faucet: Transfer failed");
        
        emit Claimed(msg.sender, token, amount);
    }

    // Allow owner to withdraw tokens if needed
    address public owner;
    constructor() {
        owner = msg.sender;
    }
    
    function withdraw(address token, uint256 amount) external {
        require(msg.sender == owner, "Not owner");
        IERC20(token).transfer(owner, amount);
    }
}
