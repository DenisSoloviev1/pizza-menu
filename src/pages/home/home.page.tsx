import { Header } from '@/widgets/header';
import { MainBanner } from './ui/main-banner';

export const HomePage = () => {
  return (
    <>
      <Header />
      <main className='mx-auto flex w-full max-w-480 flex-col gap-18'>
        <MainBanner />
        <div className='mx-auto flex w-full max-w-345 flex-col gap-18 px-8'>
          <div className='bg-red-500'>events</div>
          <div className='bg-red-500'>menu</div>
          <div className='bg-red-500'>about us</div>
          <div className='bg-red-500'>footer banner</div>
        </div>
      </main>
      <footer>footer</footer>
    </>
  );
};
