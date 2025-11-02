'use client';

import { WagmiProvider } from '@/providers/WagmiProvider';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-arc-dark text-white min-h-screen">
        <WagmiProvider>
          {children}
        </WagmiProvider>
      </body>
    </html>
  );
}


