import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Home from '../pages/Home'
import Project from '../pages/Project'
import Mobile from '../pages/Mobile'

const Router = () => {
  return (
    <BrowserRouter>
      <Navbar/>
        <Routes>
            <Route path='/' element={<Mobile/>}/>
            <Route path='/project/design' element={<Project/>}/>
        </Routes>

    </BrowserRouter>
  )
}

export default Router