import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Project from '../pages/Project'
import Home from '../pages/Home'
import Contact from '../pages/Contact'

const Router = () => {
  return (
    <BrowserRouter>
      <Navbar/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/project/design' element={<Project/>}/>
            <Route path='/contact' element={<Contact/>}/>
        </Routes>

    </BrowserRouter>
  )
}

export default Router