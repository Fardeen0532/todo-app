import React, { useState } from 'react'
import { ListTodo } from 'lucide-react';
const Navbar = () => {
    const [open, setOpen]= useState(false)
  return (
 <nav className='bg-white/10 backdrop-blur-lg border-b border-white/20 px-8 py-4 sticky top-0 z-5'>
    <div className='flex justify-between'>
        <ListTodo />
        <h1 className='font-bold mr-auto'>ToDo <span className=' text-gray-700'>App</span></h1>
        {/* <ul className='hidden md:flex space-x-6'>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
        </ul> */}
        <button
          className=" text-2xl px-1 rounded-xl hover:bg-slate-500"
          onClick={() => setOpen(!open)}
        >
          {open ? 'X':'☰' }
        </button>
    </div>
   <div className={`
    overflow-hidden transition-all duration-300 ease-in-out
    ${open ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}
`}>
    <ul className="flex flex-col space-y-3">
        <li className="hover:text-yellow-400 cursor-pointer">Home</li>
        <li className="hover:text-yellow-400 cursor-pointer">About</li>
        <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
    </ul>
</div>
    
 </nav>
  )
}

export default Navbar