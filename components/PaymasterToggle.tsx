'use client';

import { useState, useEffect } from 'react';
import { useChainId } from 'wagmi';
import { isPaymasterSupported } from '@/lib/paymasterService';

export function PaymasterToggle() {
  const chainId = useChainId();
  const [usePaymaster, setUsePaymaster] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported(isPaymasterSupported(chainId));
    if (!isPaymasterSupported(chainId)) {
      setUsePaymaster(false);
    }
  }, [chainId]);

  if (!supported) {
    return (
      <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-700/50 rounded-lg text-xs text-yellow-400">
        ⚠️ Circle Paymaster not available on this chain. Using native tokens for gas.
      </div>
    );
  }

  return (
    <div className="mb-4 p-3 bg-arc-dark rounded-lg border border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Pay Gas in USDC</p>
          <p className="text-xs text-gray-400">Use Circle Paymaster to pay fees in USDC</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={usePaymaster}
            onChange={(e) => setUsePaymaster(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-arc-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-arc-primary"></div>
        </label>
      </div>
      {usePaymaster && (
        <p className="text-xs text-green-400 mt-2">
          ✓ Gas fees will be deducted from your USDC balance
        </p>
      )}
    </div>
  );
}


