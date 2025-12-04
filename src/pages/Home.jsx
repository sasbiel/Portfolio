import React from 'react'
import bubble from '../../public/images/bubble.png'
import ig from '../../public/images/ig.png'
import linkedin from '../../public/images/in.png'
import github from '../../public/images/github.png'
import cv from '../../public/images/cv.png'
import figma from '../../public/images/figma.png'
import chara from '../../public/images/chara.png'
import vs from '../../public/images/vs.png'
import js from '../../public/images/js.png'
import projectData from '../data/ProjectData'
import figmaLogo from '../../public/images/figma-logo.png'

const Home = () => {
  return (
    <div className='flex flex-col items-center lg:h-screen w-full bg-[radial-gradient(circle,#FFFFFF,#FEBEDD)]'>
      <div className='lg:flex hidden flex-col justify-center items-center w-350 pt-[20vh]'>
        <img className='w-250 h-auto object-contain' src={bubble} alt="" />
        <div className='absolute flex flex-col w-180 mb-12 gap-4 flex-start text-white'>
          <p className='font-poppins-semibold text-[18px]'>Hi, I’m Salsabila Sausan</p>
          <p className='font-poppins-bold text-[32px]'>UI & UX Designer and <br />Front End Developer</p>
          <p className='font-poppins-medium text-[14px] w-150'>a System Informatics Network and Application student at SMKN 26 Jakarta. Passionate in creativity and love turning ideas into visual experiences, user experiences, and bringing it into reality in a website that everyone can use.</p>
          <div className='flex flex-row gap-4'>
            <img className='w-[36px]' src={ig} alt="" />
            <img className='w-[36px]' src={linkedin} alt="" />
            <img className='w-[36px]' src={github} alt="" />
            <img className='h-[36px]' src={cv} alt="" />
          </div>
        </div>
      </div>
      <img className='lg:flex hidden absolute w-120 h-auto object-contain right-13 top-18' src={chara} alt="" />
      <img className='lg:flex hidden absolute w-45 h-auto object-contain left-25 top-22' src={figma} alt="" />
      <img className='lg:flex hidden absolute w-35 h-auto object-contain left-25 bottom-22' src={js} alt="" />
      <img className='lg:flex hidden absolute w-38 h-auto object-contain right-120 top-18' src={vs} alt="" />

      <div className='lg:hidden flex flex-col items-center w-full px-3 bg-[radial-gradient(circle,#FFFFFF,#FEBEDD)] pt-20'>
        <div className='flex w-full h-40 mx-2 bg-linear-to-b from-[#80C2FF] to-[#4E95CB] rounded-[20px] z-1'>
          <div className='flex flex-col h-40 ml-5 gap-1 justify-center'>
            <p className='text-[7px] font-poppins-semibold text-white'>Hi, I’m Salsabila Sausan</p>
            <p className='text-[12px] font-poppins-bold text-white'>UI & UX Designer and <br /> Front End Developer</p>
            <p className='text-[7px] font-poppins-medium text-white w-54'>a System Informatics Network and Application student at SMKN 26 Jakarta. Passionate in creativity and love turning ideas into visual experiences, user experiences, and bringing it into reality in a website that everyone can use.</p>
            <div className='flex flex-row gap-2 pt-2 items-center'>
              <img className='w-5 h-auto object-contain' src={ig} alt="" />
              <img className='w-5 h-auto object-contain' src={linkedin} alt="" />
              <img className='w-5 h-auto object-contain' src={github} alt="" />
              <p className='text-[6px] font-poppins-bold bg-lienar-to-r from-[#FFC1C8] to-[#E8A8AF] text-white px-2 py-1 rounded-[20px]'>See my CV</p>
            </div>
          </div>
          <img className='absolute w-48 -right-6 top-16' src={chara} alt="" />
          <img className='absolute w-17 left-27 top-14' src={figma} alt="" />
          <img className='absolute w-15 left-47 top-20' src={vs} alt="" />
          <img className='absolute w-14 left-45 top-48' src={js} alt="" />
        </div>

        <div id='project' className='grid grid-cols-2 justify-between h-full mt-5 mb-5 gap-y-3 gap-x-2'>
          {projectData.map((project, i) => (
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
    </div>
  )
}

export default Home