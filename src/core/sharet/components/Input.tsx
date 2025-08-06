import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  styleClass?: string;
};

const Input: React.FC<InputProps> = ({ styleClass, ...props }) => (
  <input className={styleClass} {...props} />
);

export default Input; 