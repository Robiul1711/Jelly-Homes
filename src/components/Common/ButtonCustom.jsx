import React from 'react'

const ButtonCustom = ({children}) => {
  return (
    <button className='bg-primary font-medium py-2 px-8 lg:py-4 lg:px-16 rounded-full'>
      {children}
    </button>
  )
}

export default ButtonCustom
