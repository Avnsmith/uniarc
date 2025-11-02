/**
 * Circle Paymaster Service
 * Enables users to pay gas fees in USDC using Circle's ERC-4337 Paymaster
 * Reference: https://developers.circle.com/paymaster
 */

import { createPublicClient, http, encodeFunctionData, type Address, type Hex } from 'viem';

// Circle Paymaster Contract Addresses (update per chain)
// EntryPoint v0.8 supports: Arbitrum, Avalanche, Base, Ethereum, Optimism, Polygon, Unichain
// Get addresses from: https://developers.circle.com/paymaster
export const CIRCLE_PAYMASTER_ADDRESSES: Record<number, Address> = {
  // Ethereum Mainnet / Sepolia
  // Find at: https://developers.circle.com/paymaster/supported-chains
  11155111: '0x0000000000000000000000000000000000000000', // TODO: Update with actual Sepolia Paymaster address
  // Polygon Amoy
  80002: '0x0000000000000000000000000000000000000000', // TODO: Update with actual Polygon Amoy Paymaster address
  // Arc Testnet (if supported)
  // Note: Arc may not have Paymaster support yet - check Circle docs
  1243: '0x0000000000000000000000000000000000000000', // TODO: Update if Arc supports Paymaster
};

// EntryPoint v0.8 address (standard ERC-4337 EntryPoint)
export const ENTRYPOINT_V08_ADDRESS: Address = 
  '0x0000000071727De22E5E9d8BAf0edAc6f37da032' as Address;

// USDC addresses per chain
// Source: https://developers.circle.com/stablecoins/usdc-contract-addresses
export const USDC_ADDRESSES: Record<number, Address> = {
  11155111: '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238' as Address, // Ethereum Sepolia USDC
  80002: '0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582' as Address, // Polygon Amoy USDC
  1243: '0x0000000000000000000000000000000000000000' as Address, // TODO: Arc Testnet USDC (use MockUSDC for local)
};

/**
 * Create a user operation with Circle Paymaster sponsorship
 * This allows paying gas fees in USDC instead of native tokens
 */
export interface UserOperation {
  sender: Address;
  nonce: bigint;
  initCode: Hex;
  callData: Hex;
  callGasLimit: bigint;
  verificationGasLimit: bigint;
  preVerificationGas: bigint;
  maxFeePerGas: bigint;
  maxPriorityFeePerGas: bigint;
  paymasterAndData: Hex;
  signature: Hex;
}

/**
 * Get Circle Paymaster address for a given chain
 */
export function getPaymasterAddress(chainId: number): Address | null {
  return CIRCLE_PAYMASTER_ADDRESSES[chainId] || null;
}

/**
 * Get USDC address for a given chain
 */
export function getUSDCAddress(chainId: number): Address | null {
  return USDC_ADDRESSES[chainId] || null;
}

/**
 * Encode paymaster data for Circle Paymaster
 * The paymasterAndData field format: [paymaster_address (20 bytes)][token_address (20 bytes)][signature (variable)]
 */
export function encodePaymasterData(
  paymasterAddress: Address,
  usdcAddress: Address,
  approvalSignature?: Hex
): Hex {
  if (approvalSignature) {
    return `${paymasterAddress}${usdcAddress.slice(2)}${approvalSignature.slice(2)}` as Hex;
  }
  // For permit-based approval (ERC-2612), we'll need to generate the signature
  return `${paymasterAddress}${usdcAddress.slice(2)}` as Hex;
}

/**
 * Check if Circle Paymaster is supported on the chain
 */
export function isPaymasterSupported(chainId: number): boolean {
  return chainId in CIRCLE_PAYMASTER_ADDRESSES && 
         CIRCLE_PAYMASTER_ADDRESSES[chainId] !== '0x0000000000000000000000000000000000000000';
}

/**
 * Calculate USDC amount needed for gas payment
 * Includes 10% surcharge for Arbitrum and Base (0% for other chains)
 */
export function calculateUSDCGasCost(
  gasCost: bigint,
  chainId: number,
  usdcPriceInNative?: bigint
): bigint {
  // Default: 1:1 ratio (adjust based on actual USDC/native token price)
  const baseMultiplier = usdcPriceInNative || 1000000n; // 1 native = 1 USDC (6 decimals)
  
  let totalCost = (gasCost * baseMultiplier) / 1000000n;
  
  // 10% surcharge for Arbitrum and Base
  if (chainId === 42161 || chainId === 8453 || // Arbitrum & Base mainnet
      chainId === 421614 || chainId === 84532) { // Arbitrum & Base testnets
    totalCost = (totalCost * 110n) / 100n;
  }
  
  return totalCost;
}

