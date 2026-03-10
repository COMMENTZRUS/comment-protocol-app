'use client';

import type { ReactNode } from 'react';
import { PrivyProvider } from '@privy-io/react-auth';

type ProvidersProps = {
  children: ReactNode;
};

const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? '';

export function Providers({ children }: ProvidersProps) {
  return (
    <PrivyProvider
      appId={privyAppId}
      config={{
        appearance: {
          theme: 'dark',
          walletList: [
            'metamask',
            'rainbow',
            'coinbase_wallet',
            'detected_ethereum_wallets',
            'wallet_connect_qr',
          ],
        },
        loginMethods: ['wallet', 'email'],
        embeddedWallets: {
          ethereum: { createOnLogin: 'users-without-wallets' },
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
}

