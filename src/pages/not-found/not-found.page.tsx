'use client';

import { FC } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { Button } from '@heroui/button';

import { APP_ROUTING } from '@/shared/config/routing';
import { heading, text, Typography } from '@/shared/ui/typography';

export const NotFoundPage: FC = () => {
  return (
    <section className='flex h-screen flex-col items-center justify-center gap-4 py-4 md:py-8'>
      <div className='flex flex-col gap-6 p-4'>
        <div className='flex flex-col gap-2'>
          <Typography className={heading({ color: 'blue' })}>404.</Typography>
          <Typography as='h1' className={heading()}>
            Страницы не найдено
          </Typography>
        </div>
        <Typography className={clsx(text(), 'text-default-500')}>
          Попробуйте ввести другой адрес или вернитесь назад.
        </Typography>
        <Button
          as={Link}
          className='max-w-max'
          color='primary'
          href={APP_ROUTING.main}
          size='lg'
        >
          Главная
        </Button>
      </div>
    </section>
  );
};
