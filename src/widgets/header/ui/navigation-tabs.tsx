'use client';

import { Tab, Tabs } from '@heroui/react';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';

import { siteConfig } from '@/shared/config';

export const NavigationTabs = () => {
  const pathname = usePathname();

  return (
    <ul className='h-full basis-1/5 items-center px-0 sm:flex'>
      <Tabs
        disableCursorAnimation
        aria-label='Navigation tabs'
        classNames={{
          base: 'h-full',
          tabList: 'h-full gap-15 bg-transparent relative rounded-none p-0',
          tab: 'max-w-fit p-0 bg-trasparent hover:bg-transparent hover:text-foreground-accent',
          tabContent: clsx(
            'text-lg text-foreground font-black font-alegreya uppercase',
            'group-data-[selected=true]:text-foreground-accent',
            'group-data-[hover=true]:text-foreground-accent',
          ),
        }}
        items={siteConfig.navItems}
        selectedKey={pathname?.split('#')[1]}
      >
        {({ key, label, href }) => <Tab key={key} href={href} title={label} />}
      </Tabs>
    </ul>
  );
};
