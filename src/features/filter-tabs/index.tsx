'use client';

import { useState } from 'react';
import { Tab, Tabs } from '@heroui/react';
import clsx from 'clsx';

import { tabsConfig } from './model';

import { Icon } from '@/shared/ui/icon';

export const FilterTabs = () => {
  const [selectedKey, setSelectedKey] = useState<string | number>(
    tabsConfig[0]?.key || 'all',
  );

  return (
    <Tabs
      disableCursorAnimation
      aria-label='Filter tabs'
      classNames={{
        base: 'h-full',
        tabList:
          'relative h-20 gap-6 bg-transparent flex items-center justify-center',
        tab: 'max-w-fit p-0 bg-transparent hover:bg-transparent group relative',
        tabContent: clsx(
          'text-lg text-foreground font-black font-alegreya uppercase transition-colors',
          'group-data-[selected=true]:text-foreground-accent',
          'group-data-[hover=true]:text-foreground-accent',
        ),
        cursor: 'hidden',
      }}
      items={tabsConfig}
      selectedKey={selectedKey}
      onSelectionChange={(key) => setSelectedKey(key as string)}
    >
      {({ key, text, icon }) => (
        <Tab
          key={key}
          className='relative'
          title={
            <>
              {text}

              <Icon
                className={clsx(
                  'absolute -top-5 left-1/2 z-20 -translate-x-1/2',
                  'opacity-0 group-hover:opacity-100 group-focus:opacity-100',
                  'transition-all duration-250 ease-out',
                  'pointer-events-none',
                  'text-foreground-accent',
                )}
                name={icon}
                size={24}
              />
            </>
          }
        />
      )}
    </Tabs>
  );
};
