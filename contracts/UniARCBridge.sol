// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title UniARCBridge
 * @dev Minimal wrapper contract for Circle Bridge Kit integration on Arc Testnet
 * Handles USDC bridging to Polygon/Ethereum via Circle's CCTP
 * Supports Circle Paymaster for USDC gas payments
 */
interface ITokenMessenger {
    function depositForBurn(
        uint256 amount,
        uint32 destinationDomain,
        bytes32 mintRecipient,
        address burnToken
    ) external returns (uint64 nonce);
}

contract UniARCBridge is Ownable {
    using SafeERC20 for IERC20;

    ITokenMessenger public immutable tokenMessenger;
    IERC20 public immutable usdc;
    
    // Circle CCTP Domain IDs (update with actual values from Circle docs)
    uint32 public constant POLYGON_AMOY_DOMAIN = 0; // TODO: Update with actual domain ID
    uint32 public constant ETHEREUM_SEPOLIA_DOMAIN = 0; // TODO: Update with actual domain ID

    event BridgeInitiated(
        address indexed user,
        uint256 amount,
        uint32 destinationDomain,
        uint64 nonce,
        bytes32 mintRecipient
    );

    constructor(address _tokenMessenger, address _usdc) Ownable(msg.sender) {
        tokenMessenger = ITokenMessenger(_tokenMessenger);
        usdc = IERC20(_usdc);
    }

    /**
     * @dev Bridge USDC from Arc to another chain
     * @param amount Amount of USDC to bridge
     * @param destinationDomain Circle CCTP domain of destination chain
     * @param mintRecipient Recipient address on destination chain (32 bytes)
     */
    function bridgeOut(
        uint256 amount,
        uint32 destinationDomain,
        bytes32 mintRecipient
    ) external returns (uint64 nonce) {
        require(amount > 0, "Amount must be greater than 0");
        
        // Pull USDC from user
        usdc.safeTransferFrom(msg.sender, address(this), amount);
        
        // Approve TokenMessenger to spend USDC
        // Note: Using approve directly - in production, consider using permit pattern
        IERC20(address(usdc)).approve(address(tokenMessenger), amount);
        
        // Initiate burn via Circle Bridge Kit
        nonce = tokenMessenger.depositForBurn(
            amount,
            destinationDomain,
            mintRecipient,
            address(usdc)
        );

        emit BridgeInitiated(
            msg.sender,
            amount,
            destinationDomain,
            nonce,
            mintRecipient
        );

        return nonce;
    }

    /**
     * @dev Get domain ID for a chain name
     * @param chainName Name of the chain ("polygon" or "ethereum")
     */
    function getDomainId(string memory chainName) public pure returns (uint32) {
        bytes memory nameBytes = bytes(chainName);
        
        if (keccak256(nameBytes) == keccak256(bytes("polygon"))) {
            return POLYGON_AMOY_DOMAIN;
        } else if (keccak256(nameBytes) == keccak256(bytes("ethereum"))) {
            return ETHEREUM_SEPOLIA_DOMAIN;
        }
        
        revert("Unsupported chain");
    }
}

