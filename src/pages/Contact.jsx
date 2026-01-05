import React from 'react'
import ig from '../../public/images/ig.png'
import linkedin from '../../public/images/in.png'
import github from '../../public/images/github.png'

const Contact = () => {
  return (
    <div className='flex flex-col lg:h-screen w-full items-center justify-center bg-[radial-gradient(circle,#FFFFFF,#FEBEDD)]'>
        <div className='flex flex-col items-start gap-[20px]'>
        <p className='text-[24px] font-poppins-bold bg-gradient-to-b from-[#80C2FF] to-[#4E95CB] bg-clip-text text-transparent'>Let's Connect!</p>
        <div className='flex flex-row items-center justify-center'>
            <img className='w-[36px] h-auto object-contain' src={ig} alt="" />
            <a href='https://instagram.com/salsabila.sg' target="_blank" rel="noopener noreferrer" className='ml-5 px-3 rounded-[12px] items-center font-poppins-semibold text-white bg-gradient-to-b from-[#80C2FF] to-[#4E95CB] duration-200 hover:-translate-y-1'>@salsabila.sg</a>
        </div>
        <div className='flex flex-row items-center justify-center'>
            <img className='w-[36px] h-auto object-contain' src={github} alt="" />
            <a href='https://github.com/sasbiel' target="_blank" rel="noopener noreferrer" className='ml-5 px-3 rounded-[12px] items-center font-poppins-semibold text-white bg-gradient-to-b from-[#80C2FF] to-[#4E95CB] duration-200 hover:-translate-y-1'>github.com/sasbiel</a>
        </div>
        <div className='flex flex-row items-center justify-center'>
            <img className='w-[36px] h-auto object-contain' src={linkedin} alt="" />
            <a href='https://www.linkedin.com/in/salsabilasausan/' target="_blank" rel="noopener noreferrer" className='ml-5 px-3 rounded-[12px] items-center font-poppins-semibold text-white bg-gradient-to-b from-[#80C2FF] to-[#4E95CB] duration-200 hover:-translate-y-1'>salsabilasausan</a>
        </div>
        </div>
    </div>
  )
}

export default Contact