import { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

export type TypographyTags =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'p'
  | 'span'
  | 'small'
  | 'b'
  | 'strong'
  | 'i'
  | 'em'
  | 'sup'
  | 'sub';

export type TypographyProps<T extends ElementType = 'p'> = {
  as?: T;
  className?: string;
  children: ReactNode;
  hidden?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, 'className' | 'children' | 'as'>;
