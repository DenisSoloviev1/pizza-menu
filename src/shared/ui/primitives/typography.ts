import { tv } from 'tailwind-variants';

export const heading = tv({
  base: ['font-alegreya', 'font-extrabold', 'leading-[1.25]'],
  variants: {
    size: {
      1: 'text-[40px] md:text-[52px] xl:text-[72px] font-black',
      2: 'text-[28px] md:text-[40px] xl:text-[52px] font-black',
      3: 'text-[20px] md:text-[24px] xl:text-[32px]',
      4: 'text-[18px] md:text-[20px] xl:text-[24px]',
      5: 'text-[16px] md:text-[18px] xl:text-[20px]',
    },
    fullWidth: {
      true: 'w-full block',
    },
    align: {
      start: '',
      center: 'text-center',
      end: 'text-right',
    },
    color: {
      fire: 'from-[#FF4500] to-[#FFA500]',
      yellow: 'from-[#FF705B] to-[#FFB457]',
      blue: 'from-[#5EA2EF] to-[#0072F5]',
      cyan: 'from-[#00b7fa] to-[#01cfea]',
      green: 'from-[#6FEE8D] to-[#17c964]',
    },
  },
  defaultVariants: {
    size: 2,
  },
  compoundVariants: [
    {
      color: ['fire', 'yellow', 'blue', 'cyan', 'green'],
    },
  ],
});

export const description = tv({
  base: ['font-roboto', 'font-normal', 'leading-[1.5]'],
  variants: {
    size: {
      s: 'text-[11px] md:text-[12px] xl:text-[12px]',
    },
    align: {
      start: '',
      center: 'text-center',
      end: 'text-right',
    },
    weight: {
      400: 'font-normal',
    },
  },
  defaultVariants: {
    size: 's',
    weight: 400,
  },
});

export const text = tv({
  base: ['font-roboto', 'font-normal', 'leading-[1.5]'],
  variants: {
    size: {
      l: 'text-[16px] md:text-[18px] xl:text-[24px]',
      m: 'text-[12px] md:text-[14px] xl:text-[14px]',
    },
    align: {
      start: '',
      center: 'text-center',
      end: 'text-right',
    },
    weight: {
      400: 'font-normal',
      500: 'font-medium',
      600: 'font-semibold',
      700: 'font-bold',
      900: 'font-black',
    },
    family: {
      roboto: 'font-roboto',
      alegreya: 'font-alegreya',
    },
  },
  defaultVariants: {
    size: 'm',
    weight: 400,
  },
});
