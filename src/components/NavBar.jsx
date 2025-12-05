import React from 'react'
import { Link } from 'react-router-dom'
import '../index.css'

const NavBar = () => {
    return (
        <div className='flex justify-center space-x-30 px-15 py-2 border border-gray-400 rounded-2xl text-2xl font-semibold'>
            <Link className='cursor-pointer hover:underline hover:underline-offset-5' to="/">Home</Link>
            <Link className='cursor-pointer hover:underline hover:underline-offset-5' to="/about">About</Link>
            <Link className='cursor-pointer hover:underline hover:underline-offset-5' to="/contact">Contact</Link>
        </div>
    )
}

export default NavBar;