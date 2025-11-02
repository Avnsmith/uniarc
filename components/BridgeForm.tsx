'use client';

import { useState } from 'react';
import { parseUnits, formatUnits } from 'viem';
import { useWriteContract, useWaitForTransactionReceipt, useReadContract, useAccount, usePublicClient } from 'wagmi';
import { getRecipientAddress } from '@/lib/bridgeService';
import { BRIDGE_ABI, USDC_ABI } from '@/lib/constants';
import { isPaymasterSupported, getUSDCAddress } from '@/lib/paymasterService';

export function BridgeForm() {
  const { address } = useAccount();
  const [direction, setDirection] = useState<'out' | 'in'>('out');
  const [destinationChain, setDestinationChain] = useState<'polygon' | 'ethereum'>('polygon');
  const [amount, setAmount] = useState('');
  const [usePaymaster, setUsePaymaster] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [isBridging, setIsBridging] = useState(false);

  const bridgeAddress = process.env.NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS as `0x${string}`;
  const chainId = 1243; // Arc Testnet
  const publicClient = usePublicClient();
  
  // Read USDC balance
  const usdcAddress = getUSDCAddress(chainId);
  const { data: usdcBalance, refetch: refetchBalance } = useReadContract({
    address: usdcAddress || undefined,
    abi: USDC_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address && !!usdcAddress },
  });

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = 
    useWaitForTransactionReceipt({ hash });

  // Check if paymaster is supported
  const paymasterSupported = isPaymasterSupported(chainId);

  const handleBridge = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (!bridgeAddress) {
      alert('Bridge contract address not configured');
      return;
    }

    if (!address) {
      alert('Please connect your wallet');
      return;
    }

    try {
      setIsBridging(true);

      if (direction === 'out') {
        // Bridge Out: Arc → Polygon/Ethereum
        const amountWei = parseUnits(amount, 6); // USDC has 6 decimals
        const destinationDomain = destinationChain === 'polygon' ? 0 : 0; // TODO: Get actual domain IDs
        
        // Get recipient address (32 bytes for Circle CCTP)
        const recipientAddress = await getRecipientAddress(address);
        
        // Check if we need to approve first (if not using paymaster or if paymaster needs USDC for gas)
        if (!usePaymaster || !paymasterSupported) {
          // Standard approval flow
          if (usdcAddress && publicClient) {
            const allowance = await publicClient.readContract({
              address: usdcAddress,
              abi: USDC_ABI,
              functionName: 'allowance',
              args: [address, bridgeAddress],
            });

            if (!allowance || allowance < amountWei) {
              setIsApproving(true);
              await writeContract({
                address: usdcAddress,
                abi: USDC_ABI,
                functionName: 'approve',
                args: [bridgeAddress, amountWei],
              });
              setIsApproving(false);
            }
          }
        }
        
        // Execute bridge transaction
        // Note: With Circle Paymaster, the transaction itself would be wrapped in a UserOperation
        // For now, we're using standard transactions. Full Paymaster integration requires:
        // 1. ERC-4337 bundler connection
        // 2. UserOperation construction
        // 3. Paymaster signature/sponsorship
        
        await writeContract({
          address: bridgeAddress,
          abi: BRIDGE_ABI,
          functionName: 'bridgeOut',
          args: [amountWei, destinationDomain, recipientAddress],
        });

        // Refetch balance after successful transaction
        if (isConfirmed) {
          refetchBalance();
        }
      } else {
        // Bridge In: Polygon/Ethereum → Arc
        alert('Bridge In: Switch to Polygon/Ethereum and use Circle Bridge Kit SDK');
      }
    } catch (error) {
      console.error('Bridge error:', error);
      alert('Bridge transaction failed. Please check console for details.');
    } finally {
      setIsBridging(false);
      setIsApproving(false);
    }
  };

  const isLoading = isApproving || isBridging || isPending || isConfirming;

  return (
    <div className="space-y-4">
      {/* USDC Balance Display */}
      {usdcBalance && (
        <div className="p-3 bg-arc-dark rounded-lg border border-gray-700 text-xs">
          <span className="text-gray-400">USDC Balance: </span>
          <span className="text-white font-mono">
            {formatUnits(usdcBalance, 6)} USDC
          </span>
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setDirection('out')}
          className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
            direction === 'out'
              ? 'bg-arc-primary text-white'
              : 'bg-arc-dark text-gray-400 hover:bg-gray-800'
          }`}
        >
          Bridge Out
        </button>
        <button
          onClick={() => setDirection('in')}
          className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
            direction === 'in'
              ? 'bg-arc-primary text-white'
              : 'bg-arc-dark text-gray-400 hover:bg-gray-800'
          }`}
        >
          Bridge In
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs text-gray-400 mb-2">From</label>
          <div className="px-4 py-3 bg-arc-dark rounded-lg border border-gray-700">
            {direction === 'out' ? 'Arc Testnet' : `${destinationChain === 'polygon' ? 'Polygon Amoy' : 'Ethereum Sepolia'}`}
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-2">To</label>
          <div className="px-4 py-3 bg-arc-dark rounded-lg border border-gray-700">
            {direction === 'out' ? (
              <select
                value={destinationChain}
                onChange={(e) => setDestinationChain(e.target.value as 'polygon' | 'ethereum')}
                className="w-full bg-transparent text-white focus:outline-none"
                disabled={isLoading}
              >
                <option value="polygon">Polygon Amoy</option>
                <option value="ethereum">Ethereum Sepolia</option>
              </select>
            ) : (
              'Arc Testnet'
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-2">Amount</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="flex-1 px-4 py-3 bg-arc-dark rounded-lg border border-gray-700 text-white focus:outline-none focus:border-arc-primary"
              disabled={isLoading}
            />
            <div className="px-4 py-3 bg-arc-dark rounded-lg border border-gray-700 flex items-center">
              USDC
            </div>
          </div>
        </div>

        <button
          onClick={handleBridge}
          disabled={isLoading || !amount || parseFloat(amount) <= 0}
          className="w-full px-6 py-4 bg-gradient-to-r from-arc-primary to-arc-secondary hover:from-arc-secondary hover:to-arc-primary rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">⏳</span>
              {isApproving ? 'Approving...' : isBridging ? 'Bridging...' : isConfirming ? 'Confirming...' : 'Processing...'}
            </span>
          ) : (
            `Bridge ${direction === 'out' ? 'to' : 'from'} ${destinationChain === 'polygon' ? 'Polygon' : 'Ethereum'}`
          )}
        </button>
      </div>

      {hash && (
        <div className="mt-4 p-3 bg-arc-dark rounded-lg border border-gray-700 text-xs">
          <p className="text-gray-400">Transaction Hash:</p>
          <a
            href={`https://explorer-testnet.arc.network/tx/${hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-arc-primary hover:text-arc-secondary break-all"
          >
            {hash}
          </a>
        </div>
      )}
    </div>
  );
}

