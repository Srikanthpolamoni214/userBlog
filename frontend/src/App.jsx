import { useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import Login from './Pages/login'
import Register from './Pages/register'
import UserBlog from './Pages/userBlogPage.jsx'
import Home from './Pages/home.jsx'
import Profile from './components/profile/profile.jsx'

function App() {

  return (
   
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Login />}/>

          <Route path='/register' element={<Register />}/>
          
           <Route path='/blog' element={<UserBlog />}/>
          
           <Route path='/home' element={<Home />}/>

           <Route path='/myprofile' element={<Profile />}/>

        </Routes>


      </BrowserRouter>

   
  )
}

export default App
