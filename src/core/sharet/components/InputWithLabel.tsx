import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface InputWithLabelProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  labelClass?: string;
  inputClass?: string;
  containerClass?: string;
  iconLeft?: LucideIcon;
  iconRight?: LucideIcon;
  iconClass?: string;
}

const InputWithLabel: React.FC<InputWithLabelProps> = ({
  label,
  labelClass,
  inputClass,
  containerClass,
  iconLeft: IconLeft,
  iconRight: IconRight,
  iconClass,
  id,
  ...props
}) => (
  <div className={containerClass}>
    <label htmlFor={id} className={labelClass}>{label}</label>
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {IconLeft && <IconLeft className={iconClass} />}
      <input id={id} className={inputClass} {...props} />
      {IconRight && <IconRight className={iconClass} />}
    </div>
  </div>
);

export default InputWithLabel; 