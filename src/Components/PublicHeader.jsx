import React from 'react'
import GetStartedBtn from './GetStartedBtn'

function PublicHeader() {
  return (
    <div className='h-10 w-full flex items-center justify-between text-center py-7 bg-white'>
        <div className='flex items-center ml-5'>
            <div
            className="w-5 h-5 bg-black"
            style={{
            clipPath:
                "polygon(15% 41%, 15% 0%, 49% 0, 47% 27%, 79% 27%, 72% 78%, 25% 76%, 45% 46%)",
            }}
            ></div>
            <h1>Window Shop</h1>
        </div>
        <ul className='flex gap-3 items-center text-center mr-5'>
            <li>Product</li>
            <li>Resources</li>
            <GetStartedBtn />
            <li><button className='bg-gray-200 p-1.5 rounded'>Login</button></li>
        </ul>
    </div>
  )
}

export default PublicHeader