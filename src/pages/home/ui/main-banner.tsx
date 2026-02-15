'use client';

import Image from 'next/image';

import { heading, text, Typography } from '@/shared/ui/typography';
import { Button } from '@heroui/react';
import { customButton } from '@/shared/ui/primitives';
import Link from 'next/link';
import clsx from 'clsx';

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
        src={'/images/main-banner.webp'}
        alt='Основной баннер'
        width={900}
        height={500}
      />
    </section>
  );
};
