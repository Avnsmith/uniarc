'use client';

import { BridgeInterface } from '@/components/BridgeInterface';
import { WalletConnect } from '@/components/WalletConnect';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-arc-primary to-arc-secondary bg-clip-text text-transparent">
            UniARC
          </h1>
          <p className="text-gray-400 text-sm">
            One portal. Many chains. Move USDC like it should be.
          </p>
          <p className="text-green-400 text-xs mt-2">
            ⚡ Pay gas fees in USDC with Circle Paymaster
          </p>
        </header>

        <div className="bg-arc-dark-lighter rounded-2xl p-6 shadow-2xl border border-gray-800">
          <WalletConnect />
          <div className="mt-6">
            <BridgeInterface />
          </div>
        </div>

        <footer className="text-center mt-8 text-gray-500 text-xs">
          Powered by Circle Bridge Kit & Circle Paymaster • Arc Testnet
        </footer>
      </div>
    </main>
  );
}


