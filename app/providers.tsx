'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { HeroUIProvider } from '@heroui/system';
import { ToastProvider } from '@heroui/toast';

export interface ProvidersProps {
  children: React.ReactNode;
}

declare module '@react-types/shared' {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>['push']>[1]
    >;
  }
}

export function Providers({ children }: ProvidersProps) {
  const router = useRouter();

  return (
    <>
      <HeroUIProvider locale='ru' navigate={router.push}>
        {children}
      </HeroUIProvider>
      <ToastProvider
        placement='top-center'
        toastOffset={55}
        toastProps={{
          color: 'default',
          variant: 'flat',
          timeout: 1000,
        }}
      />
    </>
  );
}
