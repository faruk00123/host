import React, { useState } from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  const TextSmall = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
  const lettSm = Math.floor(Math.random()* TextSmall.length)

  const TextCapital = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
  const lettCa = Math.floor(Math.random()* TextCapital.length)

  

  const [num, setNum] = useState(999)
  const ValueChange = () => {
    const Number = Math.round(Math.random()* 1000);
    setNum(Number)
  }
  return (
    <div className='flex justify-center space-x-4 mt-6 text-lg font-semibold'>
        <NavLink to='/home'>Home</NavLink> 
        <NavLink to='/home/blogs'>Blogs</NavLink>
        <NavLink to='/home/blogs/login'>Login</NavLink>
        <NavLink onClick={ValueChange} to={`/home/blogs/login/${num}/${TextCapital[lettCa]}${TextSmall[lettSm]}.com`}>Dashboard</NavLink>
    </div>
  )
}

export default Navbar