import React from 'react'
import { RiTwitterXFill } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";

function Footer() {
  return (
    <div className='h-30 w-full flex flex-col justify-center items-center gap-3 bg-white'>
        <div className='text-xl flex gap-6 justify-center items-center pt-6 text-green-400'>
            <RiTwitterXFill />
            <FaInstagram />
            <CiFacebook />
        </div>
        <p className='text-center text-green-500'>&copy; 2025 Window Shop. All rights reserved.</p>
    </div>
  )
}

export default Footer