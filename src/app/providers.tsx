'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { PrivyProvider } from '@privy-io/react-auth';
import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana';

type ProvidersProps = {
  children: ReactNode;
};

const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? '';
const solanaConnectors = toSolanaWalletConnectors();

const privyConfig = {
  appearance: {
    theme: 'dark' as const,
    walletChainType: 'ethereum-and-solana' as const,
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
    ] as const,
  },
  loginMethods: ['wallet', 'email'] as const,
  embeddedWallets: {
    ethereum: { createOnLogin: 'users-without-wallets' as const },
    solana: { createOnLogin: 'users-without-wallets' as const },
  },
  externalWallets: {
    solana: { connectors: solanaConnectors },
  },
};

export function Providers({ children }: ProvidersProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <PrivyProvider appId={privyAppId} config={privyConfig}>
      {children}
    </PrivyProvider>
  );
}

