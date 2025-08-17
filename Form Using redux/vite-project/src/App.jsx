import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Screems/LOgin'
import Signup from './Screems/Signup'
import Home from './Screems/Home'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/' element={<Home/>}/>


    </Routes>
    </>
  )
}

export default App