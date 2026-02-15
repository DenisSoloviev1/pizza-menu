import clsx from 'clsx';
import Link from 'next/link';

import { MainBanner } from './ui/main-banner';
import { DeliveryInfo } from './ui/delivery-info';

import { Header } from '@/widgets/header';
import { EventsCarousel } from '@/widgets/events-carousel';
import { description, heading, text, Typography } from '@/shared/ui/typography';
import { PizzaMenu } from '@/widgets/pizza-menu';
import { siteConfig } from '@/shared/config';
import { Icon } from '@/shared/ui/icon';

export const HomePage = () => {
  return (
    <>
      <Header />

      <main className='mx-auto flex w-full max-w-480 flex-col gap-18'>
        <MainBanner />

        <section className='mx-auto w-full max-w-345 px-8'>
          <EventsCarousel />
        </section>

        <section className='mx-auto mt-4 flex w-full max-w-345 flex-col items-center gap-4 px-8'>
          <Typography as='h2' className={heading({ size: 2 })}>
            Выберите пиццу
          </Typography>

          <PizzaMenu />
        </section>

        <section
          className='flex w-full flex-col items-center gap-10'
          id='about_us'
        >
          <div className='bg-page2 flex w-full flex-col items-center gap-10 py-8'>
            <Typography as='h2' className={heading({ size: 2 })}>
              Доставка и оплата
            </Typography>

            <div className='mx-auto w-full max-w-345 px-8'>
              <DeliveryInfo />
            </div>
          </div>
        </section>

        <section className='mx-auto my-4 flex w-full max-w-345 flex-col items-center gap-4 px-8'>
          <Typography as='h2' className={heading({ size: 2 })}>
            Следите за нами в Instagram
          </Typography>

          <Typography
            as='h4'
            className={clsx(heading({ size: 4 }), 'text-foreground-neutral')}
          >
            {siteConfig.contacts.inst}
          </Typography>
        </section>
      </main>

      <footer className='bg-page-black text-foreground-inverted h-30 w-full'>
        <div className='mx-auto flex h-30 max-w-345 items-center justify-between px-8'>
          <Icon name='LogoIcon' width={120} />

          <div className='flex flex-col'>
            <Link
              className={text({ size: 'l', weight: 900, family: 'alegreya' })}
              href={`tel:${siteConfig.contacts.tel}`}
            >
              {siteConfig.contacts.tel}
            </Link>
            <Typography as='span' className={description()}>
              {siteConfig.contacts.workingHours}
            </Typography>
          </div>

          <Typography as='span' className={description()}>
            Политика конфиденциальности
          </Typography>
        </div>
      </footer>
    </>
  );
};
