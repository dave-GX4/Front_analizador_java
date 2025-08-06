import React from 'react';
import type { LucideIcon } from 'lucide-react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  styleClass?: string;
  iconLeft?: LucideIcon;
  iconRight?: LucideIcon;
  iconClass?: string;
};

const Button: React.FC<ButtonProps> = ({ children, styleClass, iconLeft: IconLeft, iconRight: IconRight, iconClass, ...props }) => (
  <button className={styleClass} {...props}>
    {IconLeft && <IconLeft className={iconClass} />}
    {children}
    {IconRight && <IconRight className={iconClass} />}
  </button>
);

export default Button; 