import clsx from 'clsx';

import { heading, description, text } from '../primitives/typography';

import { TypographyProps, TypographyTags } from './props';

export const Typography = <T extends TypographyTags = 'p'>({
  as,
  className = text(),
  children,
  hidden,
  ...rest
}: TypographyProps<T>) => {
  const Component = as || 'p';

  return (
    <Component className={clsx(className, hidden && 'sr-only')} {...rest}>
      {children}
    </Component>
  );
};

export { heading, description, text };
