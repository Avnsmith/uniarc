'use client';

import { useState } from 'react';
import { useAccount, useChainId, useSwitchChain } from 'wagmi';
import { BridgeForm } from './BridgeForm';
import { BridgeStatus } from './BridgeStatus';
import { PaymasterToggle } from './PaymasterToggle';

export function BridgeInterface() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  
  // Arc Testnet chain ID: 1243
  const ARC_CHAIN_ID = 1243;
  const isOnArc = chainId === ARC_CHAIN_ID;

  if (!isConnected) {
    return (
      <div className="text-center py-8 text-gray-400">
        Connect your wallet to start bridging
      </div>
    );
  }

  if (!isOnArc) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-400 mb-4">Please switch to Arc Testnet to use UniARC</p>
        <button
          onClick={() => switchChain({ chainId: ARC_CHAIN_ID })}
          className="px-6 py-2 bg-arc-primary hover:bg-arc-secondary rounded-lg transition-colors"
        >
          Switch to Arc Testnet
        </button>
      </div>
    );
  }

  return (
    <div>
      <PaymasterToggle />
      <BridgeForm />
      <BridgeStatus />
    </div>
  );
}


