import type { FC, SVGProps } from 'react';

import * as Icons from './assets';

export type IconName = keyof typeof Icons;

export interface IconProps extends SVGProps<SVGSVGElement> {
  name: keyof typeof Icons;
  className?: string;
  size?: number;
  width?: number;
  height?: number;
}

export const Icon: FC<IconProps> = ({
  name,
  className,
  size,
  width,
  height,
  ...props
}) => {
  const IconComponent = Icons[name] as FC<
    SVGProps<SVGSVGElement> & { size?: number }
  >;

  if (!IconComponent) return null;

  return (
    <IconComponent
      className={className}
      height={height}
      size={size}
      width={width}
      {...props}
    />
  );
};
