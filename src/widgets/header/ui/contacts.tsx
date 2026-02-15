import Link from 'next/link';
import clsx from 'clsx';

import { siteConfig } from '@/shared/config';
import { Icon } from '@/shared/ui/icon';
import { description, text } from '@/shared/ui/primitives';
import { Typography } from '@/shared/ui/typography';

export const Constacts = () => {
  return (
    <div className='flex items-center gap-2'>
      <Icon name='PhoneIcon' size={40} />
      <div className='flex flex-col'>
        <Link
          className={text({ size: 'l', weight: 900, family: 'alegreya' })}
          href={`tel:${siteConfig.contacts.tel}`}
        >
          {siteConfig.contacts.tel}
        </Link>
        <Typography
          as='span'
          className={clsx(description(), 'text-foreground-neutral')}
        >
          {siteConfig.contacts.workingHours}
        </Typography>
      </div>
    </div>
  );
};
