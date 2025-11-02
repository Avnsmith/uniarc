/**
 * Bridge Service
 * Handles Circle CCTP bridge operations and recipient address conversion
 */

import { type Address, encodePacked, keccak256, hexToBytes, bytesToHex } from 'viem';

/**
 * Convert an Ethereum address to Circle CCTP format (32 bytes)
 * Circle CCTP requires addresses to be in bytes32 format
 */
export function addressToBytes32(address: Address): `0x${string}` {
  // Remove 0x prefix and pad to 32 bytes (64 hex chars)
  const addressWithoutPrefix = address.slice(2);
  return `0x${addressWithoutPrefix.padStart(64, '0')}` as `0x${string}`;
}

/**
 * Get recipient address for Circle CCTP bridge
 * Converts standard Ethereum address to 32-byte format
 */
export async function getRecipientAddress(address?: Address): Promise<`0x${string}`> {
  // In a real implementation, this would get the connected wallet address
  // For now, we'll use a placeholder that needs to be replaced
  if (!address) {
    throw new Error('Recipient address is required');
  }
  
  return addressToBytes32(address);
}

/**
 * Circle CCTP Domain IDs
 * These need to be updated with actual values from Circle documentation
 */
export const CIRCLE_DOMAINS: Record<string, number> = {
  'polygon-amoy': 0, // TODO: Get actual domain ID
  'ethereum-sepolia': 0, // TODO: Get actual domain ID
  'arc-testnet': 0, // TODO: Get actual domain ID if supported
};

/**
 * Get domain ID for a destination chain
 */
export function getDomainId(chainName: string): number {
  const domain = CIRCLE_DOMAINS[chainName];
  if (domain === undefined) {
    throw new Error(`Unknown chain: ${chainName}`);
  }
  return domain;
}


