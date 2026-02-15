import { tv } from 'tailwind-variants';

export const customSwiper = tv({
  slots: {
    buttons:
      'absolute top-1/2 z-[5] rounded-full p-2 bg-transparent hover:bg-foreground-soft border-1 border-divider',
    nextBtn: 'right-4 -translate-y-1/2',
    prevBtn: 'left-4 -translate-y-1/2',
  },
  variants: {
    disabled: {
      true: 'opacity-40 cursor-not-allowed',
    },
  },
  compoundVariants: [
    {
      disabled: true,
      class: 'opacity-40 cursor-not-allowed',
    },
  ],
});
