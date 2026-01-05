import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='flex fixed w-full pt-[6vh] z-50'>
        <div className='flex lg:w-350 w-full justify-end mr-3'>
          {/* dekstop */}
            <div className='hidden lg:flex flex-row bg-[#4E95CB] rounded-[50px] items-center justify-center gap-8 px-6 py-2 mr-10'>
                <Link to="/" className='font-poppins-semibold text-[16px] text-white transition-all duration-300 hover:text-[#FFC1C8] hover:-translate-y-0.5'>Home</Link>
                <Link to="/project/design" className='font-poppins-semibold text-[16px] text-white transition-all duration-300 hover:text-[#FFC1C8] hover:-translate-y-0.5'>Project</Link>
                <Link to='/contact' className='font-poppins-semibold text-[16px] bg-gradient-to-r from-[#FFC1C8] to-[#E8A8AF] rounded-[20px] px-3 py-1 -mr-3 text-white transition-all duration-300 hover:text-[#4E95CB] hover:-translate-y-0.5'>Let's Connect</Link>
            </div>
          {/* mobile */}
            <div className='lg:hidden flex flex-row bg-[#4E95CB] rounded-[50px] items-center justify-center gap-4 px-3 py-1'>
                <a href='#home' className='font-poppins-semibold text-[10px] text-white transition-all duration-300 hover:text-[#FFC1C8] hover:-translate-y-0.5'>Home</a>
                <a href='#project' className='font-poppins-semibold text-[10px] text-white transition-all duration-300 hover:text-[#FFC1C8] hover:-translate-y-0.5'>Project</a>
                <a href='#contact' className='font-poppins-semibold text-[10px] bg-gradient-to-r from-[#FFC1C8] to-[#E8A8AF] rounded-[20px] px-2 py-1 -mr-2 text-white transition-all duration-300 hover:text-[#4E95CB] hover:-translate-y-0.5'>Let's Connect</a>
            </div>
        </div>
    </div>
  )
}

export default Navbar 
