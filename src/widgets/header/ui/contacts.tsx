import Link from 'next/link';
import clsx from 'clsx';

import { siteConfig } from '@/shared/config';
import { Icon } from '@/shared/ui/icon';
import { description, text } from '@/shared/ui/primitives';

export const Constacts = () => {
  return (
    <div className='flex items-center gap-2'>
      <Icon name='PhoneIcon' size={40} />
      <div className='flex flex-col'>
        <Link
          href={`tel:${siteConfig.contacts.tel}`}
          className={text({ size: 'l', weight: 900, family: 'alegreya' })}
        >
          {siteConfig.contacts.tel}
        </Link>
        <span className={clsx(description(), 'text-foreground-neutral')}>
          {siteConfig.contacts.workingHours}
        </span>
      </div>
    </div>
  );
};
