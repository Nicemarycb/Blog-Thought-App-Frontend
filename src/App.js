import React from 'react'
// import Navbar from './Components/Navbar'
// import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import PostDetails from './Pages/PostDetails'
import CreatePost from './Pages/CreatePost'
import EditPost from './Pages/EditPost'
import Profile from './Pages/Profile'
import { UserContextProvider } from './Context/UserContext'
import Navbar from './Components/Navbar'
import MyBlogs from './Pages/MyBlogs'

function App() {
  return (

    <UserContextProvider>
      <Routes>
        <Route excat path='/' element={<Home />} />
        <Route excat path='/login' element={<Login />} />
        <Route excat path='/register' element={<Register />} />
        <Route excat path='/posts/post/:id' element={<PostDetails />} />
        <Route excat path='/write' element={<CreatePost />} />
        <Route excat path='/edit/:id' element={<EditPost />} />
        <Route excat path='/profile/:id' element={<Profile />} />
        <Route excat path='/myblogs/:id' element={<MyBlogs />} />
        
      



      </Routes>

    </UserContextProvider>



  )
}

export default App
