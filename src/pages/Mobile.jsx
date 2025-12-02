import React, { useState } from 'react'
import ig from '../../public/images/ig.png'
import linkedin from '../../public/images/in.png'
import github from '../../public/images/github.png'
import cv from '../../public/images/cv.png'
import chara from '../../public/images/chara.png'
import figma from '../../public/images/figma.png'
import vs from '../../public/images/vs.png'
import js from '../../public/images/js.png'
import projectData from '../data/ProjectData'
import figmaLogo from '../../public/images/figma-logo.png'

const Mobile = () => {
  const [data, setData] = useState(projectData)
  return (
    <div className='flex flex-col items-center w-full min-h-screen px-3 bg-[radial-gradient(circle,#FFFFFF,#FEBEDD)] pt-20'>
        <div className='flex w-full h-40 mx-2 bg-gradient-to-b from-[#80C2FF] to-[#4E95CB] rounded-[20px] z-1'>
            <div className='flex flex-col h-40 ml-5 gap-1 justify-center'>
                <p className='text-[7px] font-poppins-semibold text-white'>Hi, I’m Salsabila Sausan</p>
                <p className='text-[12px] font-poppins-bold text-white'>UI & UX Designer and <br /> Front End Developer</p>
                <p className='text-[7px] font-poppins-medium text-white w-54'>a System Informatics Network and Application student at SMKN 26 Jakarta. Passionate in creativity and love turning ideas into visual experiences, user experiences, and bringing it into reality in a website that everyone can use.</p>
            <div className='flex flex-row gap-2 pt-2 items-center'>
                <img className='w-5 h-auto object-contain' src={ig} alt="" />
                <img className='w-5 h-auto object-contain' src={linkedin} alt="" />
                <img className='w-5 h-auto object-contain' src={github} alt="" />
                <p className='text-[6px] font-poppins-bold bg-gradient-to-r from-[#FFC1C8] to-[#E8A8AF] text-white px-2 py-1 rounded-[20px]'>See my CV</p>
            </div>
            </div>
            <img className='absolute w-48 -right-6 top-16' src={chara} alt="" />
            <img className='absolute w-17 left-27 top-14' src={figma} alt="" />
            <img className='absolute w-15 left-47 top-20' src={vs} alt="" />
            <img className='absolute w-14 left-45 top-48' src={js} alt="" />
        </div>
        
          <div className='flex flex-row flex-wrap justify-center w-full w-full h-full mt-5 mb-5 gap-y-3 gap-x-2'>
            {data.map((project, i) => (
            <div key={i} className='flex flex-col bg-white rounded-[10px] px-2 py-2'>
              <img className='w-40 h-auto object-contain rounded-[10px]' src={project.Image} alt="" />
              <div className='flex flex-row font-poppins-semibold justify-between mt-2'>
                <p className='text-[8px]'>{project.FirstName} <br /> {project.LastName}</p>
                <p className='h-fit bg-linear-to-b from-[#4E95CB] to-[#80C2FF] text-[6px] text-white rounded-[12px] px-1 items-center'>{project.Category}</p>
              </div>
              <div className='flex flex-row items-center justify-between mt-1 font-poppins-regular'>
                <p className='text-[5.5px]'>{project.Description}</p>
                <img className='w-3' src={figmaLogo} alt="" />
              </div>
            </div>
            ))}
            </div>
    </div> 
  )
}

export default Mobile