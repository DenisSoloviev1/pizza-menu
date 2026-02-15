import clsx from 'clsx';

import { Icon } from '@/shared/ui/icon';
import { description, text } from '@/shared/ui/primitives';
import { Typography } from '@/shared/ui/typography';

export const Cart = () => {
  return (
    <div className='flex items-center gap-2'>
      <Icon name='CartIcon' size={40} />
      <div className='flex flex-col'>
        <Typography
          as='strong'
          className={clsx(
            text({ weight: 900, family: 'alegreya' }),
            'text-lg!',
          )}
        >
          Ваш заказ
        </Typography>
        <Typography
          as='span'
          className={clsx(description(), 'text-foreground-neutral')}
        >
          Итальянская и ещё 2 пиццы
        </Typography>
      </div>
    </div>
  );
};
