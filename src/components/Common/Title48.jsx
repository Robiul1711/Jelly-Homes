import React from 'react';

const Title48 = ({ children, className = '' }) => {
  return (
    <div
      className={`font-sans text-2xl md:text-[32px] lg:text-[48px] font-bold leading-[150%] ${className}`}
    >
      {children}
    </div>
  );
};

export default Title48;
