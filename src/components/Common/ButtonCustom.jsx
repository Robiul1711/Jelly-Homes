import React from 'react'

const ButtonCustom = ({children}) => {
  return (
    <button className='bg-primary font-medium py-4 px-16 rounded-full'>
      {children}
    </button>
  )
}

export default ButtonCustom
