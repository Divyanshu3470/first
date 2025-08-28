import React from 'react'
import Logo from '../assets/myntra.png'
import {Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      <div className=' bg-white flex justify-between items-center h-[100px] drop-shadow-2xl'>
        <div className="flex justify-between items-center gap-10 m-5px ">
          <img src={Logo} alt="Logo" className='h-10 w-15 px-10 font' />
          <NavLink to='/Women' className='font-semibold'>WOMEN</NavLink>
          <NavLink to='/Kids' className='font-semibold'>KIDS</NavLink>
          <NavLink to='/Home' className='font-semibold'>HOME</NavLink>
          <NavLink to='/Men' className='font-semibold'>MEN</NavLink>
          <NavLink to='/Beauty' className='font-semibold'>BEAUTY</NavLink>
          <NavLink to='/Genz' className='font-semibold'>GENZ</NavLink>
          <NavLink to='/Studio' className='font-semibold'>STUDIO</NavLink>
        </div>
        <input type="search" name="searchbar" id="searchbar" placeholder='Search for products, brands and more' className='bg-gray-100 m-20 w-[400px] py-2 px-4 rounded-lg text-gray-500' />
      </div>
    </div> 
  )
}

export default Navbar