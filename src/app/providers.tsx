'use client';

import type { ReactNode } from 'react';
import { PrivyProvider } from '@privy-io/react-auth';
import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana';

type ProvidersProps = {
  children: ReactNode;
};

const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? '';

const solanaConnectors = toSolanaWalletConnectors();

export function Providers({ children }: ProvidersProps) {
  return (
    <PrivyProvider
      appId={privyAppId}
      config={{
        appearance: {
          theme: 'dark',
          walletChainType: 'ethereum-and-solana',
          // Mobile-friendly options first (deep links / in-app browser); desktop options after
          walletList: [
            'metamask',
            'phantom',
            'rainbow',
            'coinbase_wallet',
            'solflare',
            'backpack',
            'detected_ethereum_wallets',
            'detected_solana_wallets',
            'wallet_connect_qr',
          ],
        },
        loginMethods: ['wallet', 'email'],
        embeddedWallets: {
          ethereum: { createOnLogin: 'users-without-wallets' },
          solana: { createOnLogin: 'users-without-wallets' },
        },
        externalWallets: {
          solana: {
            connectors: solanaConnectors,
          },
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
}

