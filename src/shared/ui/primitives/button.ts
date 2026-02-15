import { tv } from 'tailwind-variants';

export const customButton = tv({
  base: [
    'inline-flex',
    'items-center',
    'justify-center',
    'gap-1',
    'w-fit',
    'text-[16px] md:text-[18px]',
    'uppercase',
    'font-black',
    'leading-[1]',
    'font-alegreya',
    'rounded-[5px]',
    'transition-all',
    'duration-300',
    'disabled:cursor-not-allowed',
  ],
  variants: {
    color: {
      primary: [
        'bg-[var(--color-button-primary-bg)]',
        'text-[var(--color-foreground-inverted)]',
        'hover:bg-[var(--color-button-primary-bg-hover)]',
        'focus:bg-[var(--color-button-primary-bg-focus)]',
        'active:bg-[var(--color-button-primary-bg-pressed)]',
      ],
      neutral: [
        'bg-[var(--color-button-neutral-bg)]',
        'text-[var(--color-foreground-neutral)]',
        'hover:bg-[var(--color-button-neutral-bg)]/70',
      ],
    },
    size: {
      s: 'text-[12px] px-2 py-1.5 min-h-7',
      m: 'text-[14px] px-3 py-2 min-h-9',
      l: 'text-[16px] px-4 py-3 min-h-12',
      xl: 'text-[24px] px-16 py-4 min-h-15',
    },
    disabled: {
      true: '',
    },
    fullWidth: {
      true: 'w-full max-w-full',
    },
  },
  compoundVariants: [
    {
      disabled: true,
      class: [
        'pointer-events-none',
        'hover:bg-[initial]',
        'hover:text-[initial]',
        'hover:border-[initial]',
      ],
    },
    // Primary disabled states
    {
      color: 'primary',
      disabled: true,
      class: ['bg-[var(--color-button-primary-bg-disabled)]'],
    },
    // Neutral disabled states
    {
      color: 'neutral',
      disabled: true,
      class: ['bg-[var(--color-button-neutral-bg-disabled)]'],
    },
  ],
  defaultVariants: {
    color: 'primary',
  },
});
