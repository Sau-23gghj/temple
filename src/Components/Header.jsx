import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Resnav from './Resnav';
import { CiSearch } from "react-icons/ci";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineFavoriteBorder } from "react-icons/md";
const Header = () => {
  const [isopen, setOpen]=useState(false)
   const opennav =()=>{
    setOpen(true)
   }
   const closemodel = () => setOpen(false)
  return (
    <>
    {
   (isopen && <Resnav close ={closemodel}/>)
    }
      <header className='w-[100%] h-[80px] flex justify-around items-center  bg-white shadow-xl px-1 md:top-0 sticky z-30'>
        <div className='flex justify-center items-center h-full '>
          <img className='w-[200px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/brand.png" alt="" />
        </div>
        <nav className='hidden lg:block'> 
          <ul className='flex gap-9 text-[18px] font-serif'>
        
            <li ><NavLink to={"/"}>Home</NavLink></li>
            <li><NavLink to={"/donatoin"}>Donation</NavLink></li>
            <li><NavLink to={"/events"}>Events</NavLink></li>
            <li><NavLink to={"/gallery"}>Gallery</NavLink></li>
            <li><NavLink to={"/blogs"}>Blogs</NavLink></li>
            <li><NavLink to={"/about"}>About Us</NavLink></li>
            <li><NavLink to={"/contact"}>Contact</NavLink></li>
          </ul>
        </nav>
        <div className='flex gap-2 md:gap-8 '>
          <div className='w-20px m-auto'><CiSearch className='text-2xl' /></div>
          
          <MdOutlineFavoriteBorder  className='text-2xl'  />
          <RxHamburgerMenu  onClick={opennav} className='text-2xl'  />
        </div>
      </header>
    </>
  )
}

export default Header
