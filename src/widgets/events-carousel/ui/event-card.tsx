import { FC } from 'react';
import Image from 'next/image';

import {
  description as descriptionStyles,
  heading,
  Typography,
} from '@/shared/ui/typography';

type EventCardProps = {
  image: string;
  title: string;
  description: string;
};

export const EventCard: FC<EventCardProps> = ({
  image,
  title,
  description,
}) => {
  return (
    <div className='flex w-full flex-col gap-1'>
      <Image
        alt={image}
        className='rounded-sm object-cover'
        height={250}
        src={`/images/events/${image}.webp`}
        width={400}
      />
      <Typography as='h4' className={heading({ size: 4 })}>
        {title}
      </Typography>
      <Typography as='small' className={descriptionStyles()}>
        {description}
      </Typography>
    </div>
  );
};
