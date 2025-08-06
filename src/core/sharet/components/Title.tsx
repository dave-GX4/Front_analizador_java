import React from 'react';

type TitleProps = {
  children: React.ReactNode;
  styleClass?: string;
};

const Title: React.FC<TitleProps> = ({ children, styleClass }) => (
  <h1 className={styleClass}>{children}</h1>
);

export default Title; 