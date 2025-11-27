'use client';

import { PrivyProvider as PrivyProviderBase } from '@privy-io/react-auth';
import { env } from '@/lib/env';

export function PrivyProvider({ children }: { children: React.ReactNode }) {
  return (
    <PrivyProviderBase
      appId={env.NEXT_PUBLIC_PRIVY_APP_ID}
      config={{
        loginMethods: ['email', 'sms'],
        appearance: {
          theme: 'dark',
          accentColor: '#6366f1',
        },
      }}
    >
      {children}
    </PrivyProviderBase>
  );
}

