'use client';

import { useState, useEffect } from 'react';
import { useWatchContractEvent } from 'wagmi';
import { BRIDGE_ABI } from '@/lib/constants';

export function BridgeStatus() {
  const [status, setStatus] = useState<string | null>(null);
  const [bridgeEvent, setBridgeEvent] = useState<any>(null);

  const bridgeAddress = process.env.NEXT_PUBLIC_BRIDGE_CONTRACT_ADDRESS as `0x${string}`;

  useWatchContractEvent({
    address: bridgeAddress,
    abi: BRIDGE_ABI,
    eventName: 'BridgeInitiated',
    onLogs(logs) {
      const latest = logs[logs.length - 1];
      setBridgeEvent(latest);
      setStatus('Bridge initiated! Waiting for relayer confirmation...');
    },
  });

  useEffect(() => {
    if (bridgeEvent) {
      // In a real implementation, you would:
      // 1. Poll Circle's API for attestation
      // 2. Monitor relayer status
      // 3. Show completion when USDC is minted on destination
      
      const timer = setTimeout(() => {
        setStatus('Bridge completed! Check destination chain.');
      }, 30000); // Mock 30s delay

      return () => clearTimeout(timer);
    }
  }, [bridgeEvent]);

  if (!status) return null;

  return (
    <div className="mt-4 p-4 bg-arc-dark rounded-lg border border-gray-700">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
        <div>
          <p className="text-sm font-semibold">Status: {status}</p>
          {bridgeEvent && (
            <p className="text-xs text-gray-400 mt-1">
              Nonce: {bridgeEvent.args?.nonce?.toString() || 'N/A'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}


