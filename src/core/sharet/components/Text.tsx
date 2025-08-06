import React from 'react';

type TextProps = {
  children: React.ReactNode;
  styleClass?: string;
};

const Text: React.FC<TextProps> = ({ children, styleClass }) => (
  <p className={styleClass}>{children}</p>
);

export default Text; 