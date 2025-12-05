import React from 'react'
import {Routes, Route} from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import NavBar from './components/NavBar'


const App = () => {
  return (
    <div className='flex flex-col space-y-5 items-center h-screen mt-10 font-outfit'>

      <div>
        <NavBar />
      </div>

      <div className='border-2 border-gray-300 w-[70%] rounded-xl h-[60%] flex justify-center py-10 px-20'>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/contact' element={<Contact />}/>
        </Routes>
      </div>

    </div>
  )
}

export default App;