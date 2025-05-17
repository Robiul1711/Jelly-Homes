import React from 'react';
import clsx from 'clsx'; // Optional but helpful for merging classes

const Title20 = ({ children, className = '' }) => {
  return (
    <div
      className={clsx(
        'text-[#767676] lg:text-[20px] leading-[25px] lg:leading-[30px] font-sans',
        className
      )}
    >
      {children}
    </div>
  );
};

export default Title20;

