// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title MockUSDC
 * @dev Mock USDC contract for local testing
 */
contract MockUSDC is ERC20 {
    constructor() ERC20("Mock USDC", "USDC") {
        // Mint 1,000,000 USDC to deployer (6 decimals)
        _mint(msg.sender, 1_000_000 * 10**6);
    }

    // Function to mint tokens for testing
    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }

    // Override decimals to 6 (like real USDC)
    function decimals() public pure override returns (uint8) {
        return 6;
    }
}


