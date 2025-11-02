'use client';

import { useAccount, useDisconnect, useConnect } from 'wagmi';

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { connect, connectors } = useConnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center justify-between p-4 bg-arc-dark rounded-xl border border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <div>
            <p className="text-xs text-gray-400">Wallet</p>
            <p className="text-sm font-mono">{address.slice(0, 6)}...{address.slice(-4)}</p>
          </div>
        </div>
        <button
          onClick={() => disconnect()}
          className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  const availableConnectors = connectors.filter(c => c.id === 'injected' || c.id === 'walletConnect');

  return (
    <div className="p-4 bg-arc-dark rounded-xl border border-gray-700">
      <p className="text-xs text-gray-400 mb-3">Connect Wallet</p>
      <div className="flex gap-2">
        {availableConnectors.map((connector) => (
          <button
            key={connector.id}
            onClick={() => connect({ connector })}
            className="flex-1 px-4 py-2 text-sm bg-arc-primary hover:bg-arc-secondary rounded-lg transition-colors"
          >
            {connector.name}
          </button>
        ))}
      </div>
    </div>
  );
}


