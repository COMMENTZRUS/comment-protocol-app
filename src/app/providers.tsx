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
          walletList: [
            'metamask',
            'rainbow',
            'coinbase_wallet',
            'phantom',
            'solflare',
            'backpack',
            'detected_ethereum_wallets',
            'detected_solana_wallets',
            'wallet_connect_qr',
            'wallet_connect_qr_solana',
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

