'use client';

import { FC, useEffect } from 'react';
import { Button } from '@heroui/button';
import clsx from 'clsx';

import { heading, text, Typography } from '@/shared/ui/typography';
import { customButton } from '@/shared/ui/primitives';

type ErrorPageProps = {
  error: Error;
  reset: VoidFunction;
};

export const ErrorPage: FC<ErrorPageProps> = ({ error, reset }) => {
  useEffect(() => {
    // Log the error to an error reporting service
    /* eslint-disable no-console */
    console.error(error);
  }, [error]);

  return (
    <section className='flex h-screen flex-col items-center justify-center gap-4 py-4 md:py-8'>
      <div className='flex flex-col gap-6 p-4'>
        <div className='flex flex-col gap-2'>
          <Typography as='h2' className={heading({ color: 'fire' })}>
            500.{' '}
          </Typography>
          <Typography as='h1' className={heading()}>
            Произошла ошибка
          </Typography>
        </div>
        <div>
          <Typography className={text()}>
            Наша команда уже это исправляет.
          </Typography>
          <Typography className={clsx(text(), 'text-default-500')}>
            Попробуйте перезагрузить страницу или выполнить действие еще раз.
          </Typography>
        </div>
        <Button
          className={clsx(customButton(), 'max-w-max')}
          size='lg'
          onPress={reset}
        >
          Перезагрузить
        </Button>
      </div>
    </section>
  );
};
