'use client';

import { Link, Navbar, NavbarBrand, NavbarContent } from '@heroui/react';

import { NavigationTabs } from './ui/navigation-tabs';
import { Constacts } from './ui/contacts';
import { Cart } from './ui/cart';

import { Icon } from '@/shared/ui/icon';
import { appRouting } from '@/shared/config';

export const Header = () => {
  return (
    <Navbar
      classNames={{
        base: 'bg-content1',
        wrapper: 'mx-auto max-w-345 px-8 h-16 md:h-32',
      }}
      maxWidth='full'
      position='sticky'
    >
      <NavbarContent className='basis-full gap-15 px-0'>
        <NavbarBrand as='li' className='max-w-fit'>
          <Link
            className='text-foreground flex items-center justify-start gap-1 transition-all duration-300 ease-in-out hover:opacity-75'
            href={appRouting.main}
          >
            <Icon name='LogoIcon' />
          </Link>
        </NavbarBrand>
        <NavigationTabs />
      </NavbarContent>

      <NavbarContent className='hidden basis-1/4 px-0 sm:flex' justify='end'>
        <Constacts />
      </NavbarContent>

      <NavbarContent className='hidden basis-1/4 px-0 sm:flex' justify='end'>
        <Cart />
      </NavbarContent>

      <NavbarContent className='basis-1 pl-4 sm:hidden' justify='end'>
        burger menu
      </NavbarContent>
    </Navbar>
  );
};
