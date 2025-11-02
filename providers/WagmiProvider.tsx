'use client';

import { ReactNode } from 'react';
import { WagmiProvider as WProvider, createConfig, http } from 'wagmi';
import { createWeb3Modal } from '@web3modal/wagmi/react';
import { polygonAmoy, sepolia } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { injected, walletConnect } from '@wagmi/connectors';

// Arc Testnet configuration (custom chain)
const arcTestnet = {
  id: 1243,
  name: 'Arc Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Ethereum',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: [process.env.NEXT_PUBLIC_ARC_RPC_URL || 'https://rpc-testnet.arc.network'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Arc Explorer',
      url: 'https://explorer-testnet.arc.network',
    },
  },
  testnet: true,
};

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '';

if (!projectId) {
  console.warn('NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set');
}

const metadata = {
  name: 'UniARC',
  description: 'Universal bridge into ARC',
  url: 'https://uniarc.xyz',
  icons: ['https://uniarc.xyz/logo.png'],
};

const config = createConfig({
  chains: [arcTestnet, polygonAmoy, sepolia],
  connectors: [
    injected(),
    ...(projectId ? [walletConnect({ projectId, metadata })] : []),
  ],
  transports: {
    [arcTestnet.id]: http(),
    [polygonAmoy.id]: http(),
    [sepolia.id]: http(),
  },
});

const queryClient = new QueryClient();

if (projectId) {
  createWeb3Modal({
    wagmiConfig: config,
    projectId,
    enableAnalytics: false,
  });
}

export function WagmiProvider({ children }: { children: ReactNode }) {
  return (
    <WProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WProvider>
  );
}

