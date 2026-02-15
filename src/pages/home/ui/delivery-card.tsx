import { FC } from 'react';
import clsx from 'clsx';
import Image from 'next/image';

import { DeliveryCard as DeliveryCardType } from '../model';

import { Typography } from '@/shared/ui/typography';
import {
  heading,
  description as descriptionStyles,
} from '@/shared/ui/typography';

type DeliveryCardProps = DeliveryCardType;

export const DeliveryCard: FC<DeliveryCardProps> = ({
  title,
  description,
  icon,
}) => {
  return (
    <div
      className={clsx(
        'bg-content1',
        'border-foreground/10 border',
        'flex items-center gap-4',
        'rounded-sm p-6 text-center',
        'shadow-sm backdrop-blur-sm',
        'transition-all duration-300',
        'hover:-translate-y-1 hover:shadow-md',
      )}
    >
      <Image
        alt={icon}
        height={80}
        src={`/images/delivery/${icon}.webp`}
        width={80}
      />

      <div className='flex flex-col gap-1 text-start'>
        <Typography as='h4' className={heading({ size: 4 })}>
          {title}
        </Typography>

        <Typography as='p' className={descriptionStyles()}>
          {description}
        </Typography>
      </div>
    </div>
  );
};
