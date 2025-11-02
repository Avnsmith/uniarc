// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title MockTokenMessenger
 * @dev Mock implementation of Circle TokenMessenger for local testing
 * Simulates Circle CCTP depositForBurn functionality
 */
contract MockTokenMessenger {
    uint64 private nonceCounter;
    
    event DepositForBurn(
        uint64 indexed nonce,
        address indexed burnToken,
        uint256 amount,
        address indexed depositor,
        bytes32 mintRecipient,
        uint32 destinationDomain
    );

    /**
     * @dev Simulates Circle's depositForBurn function
     * Burns tokens and emits event with nonce for tracking
     */
    function depositForBurn(
        uint256 amount,
        uint32 destinationDomain,
        bytes32 mintRecipient,
        address burnToken
    ) external returns (uint64 nonce) {
        require(amount > 0, "Amount must be greater than 0");
        require(burnToken != address(0), "Invalid burn token");
        
        // Transfer tokens from caller (should be approved)
        IERC20(burnToken).transferFrom(msg.sender, address(this), amount);
        
        // Increment nonce for tracking
        nonce = ++nonceCounter;
        
        emit DepositForBurn(
            nonce,
            burnToken,
            amount,
            msg.sender,
            mintRecipient,
            destinationDomain
        );
        
        return nonce;
    }
    
    /**
     * @dev Get current nonce (for testing)
     */
    function getNonce() external view returns (uint64) {
        return nonceCounter;
    }
}

