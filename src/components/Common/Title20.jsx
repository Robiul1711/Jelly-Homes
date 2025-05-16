import React from 'react';
import clsx from 'clsx'; // Optional but helpful for merging classes

const Title20 = ({ children, className = '' }) => {
  return (
    <div
      className={clsx(
        'text-[#767676] text-[20px]  leading-[30px] font-sans',
        className
      )}
    >
      {children}
    </div>
  );
};

export default Title20;

