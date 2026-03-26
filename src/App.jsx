import React from 'react'
import Home from './Home'
import Error404 from './Components/Error404'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Card from './Components/Card'
import Navbar from './Components/Navbar'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      {/* <Navbar/> */}
      <Routes>

        <Route path='/' element={<Home/>}/>
        <Route path='*' element={<Error404/>}/>
      </Routes>
   
      
      
      </BrowserRouter>
      
   
  
    </div>
  )
}

export default App
