import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='flex fixed w-full pt-[6vh] z-50'>
        <div className='flex lg:w-350 w-full justify-end mr-3'>
            <div className='flex flex-row bg-[#4E95CB] rounded-[50px] items-center justify-center lg:gap-8 gap-4 lg:px-8 lg:py-2 px-4 py-1 lg:mr-10'>
                <Link to="/" className='font-poppins-semibold lg:text-[16px] text-[12px] text-white'>Home</Link>
                <Link to="/project/design" className='font-poppins-semibold lg:text-[16px] text-[12px] text-white'>Project</Link>
                <p className='font-poppins-semibold lg:text-[16px] text-[12px] bg-gradient-to-r from-[#FFC1C8] to-[#E8A8AF] rounded-[20px] lg:px-3 px-2 lg:py-1 lg:-mr-3 -mr-2 text-white'>Contact</p>
            </div>
        </div>
    </div>
  )
}

export default Navbar 
