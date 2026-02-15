'use client';

import Image from 'next/image';
import { Button } from '@heroui/react';
import Link from 'next/link';
import clsx from 'clsx';

import { customButton } from '@/shared/ui/primitives';
import { heading, text, Typography } from '@/shared/ui/typography';

export const MainBanner = () => {
  return (
    <section className='flex w-full items-center justify-between'>
      <div className='mx-auto flex flex-col gap-8 px-8'>
        <Typography as='h1' className={clsx(heading({ size: 1 }), 'truncate')}>
          Пицца на заказ
        </Typography>
        <Typography as='strong' className={text({ size: 'l' })}>
          Бесплатная и быстрая доставка за час <br />в любое удобное для вас
          время
        </Typography>
        <Button as={Link} className={customButton({ size: 'xl' })} href='#menu'>
          Выбрать пиццу
        </Button>
      </div>
      <Image
        alt='Основной баннер'
        height={500}
        loading='eager'
        src={'/images/main-banner.webp'}
        width={900}
      />
    </section>
  );
};
