import React from 'react'

const PhoneSection = () => {
  return (
    <div>
      <div className='w-full mb-8 bg-[#161A1F] h-72'>
      <div className='px-1 mx-auto max-w-7xl '>
        <div className='flex items-center justify-around pt-4'>
        <div className='flex flex-col pt-1'>
          <img src="https://www.swiggy.com/corporate/wp-content/uploads/2024/10/Group-300x91.png" alt="" className='w-32 mb-4' />
          <h2 className='mb-4 text-4xl font-bold text-white'>Get the Swiggy App now!</h2>
          <h4 className='text-lg text-white'>For best offers and discounts curated specially for you.</h4>
        </div>
        <div>
          <img src="https://www.swiggy.com/corporate/wp-content/uploads/2024/10/app-now-pic-2.webp" alt="" className='w-[470px] py-4 ' />
        </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default PhoneSection