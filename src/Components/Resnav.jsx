import React from 'react'
import { useEffect } from 'react';
import { BiX } from "react-icons/bi";
import { Link, NavLink } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
const Resnav = ({ close }) => {
    useEffect(() => {
        document.body.style.overflowY = "hidden";
        return () => {
            document.body.style.overflowY = "scroll";
        }
    }, [])
    return (
        <>
            <div className={`lg:hidden w-[100%]  flex flex-col sm:w-[350px]  p-2 z-50 h-[100vh] bg-black text-white absolute  duration-500 box-border `}>
                {/*nav logo */}
                <div id='logo' className='w-[100%] flex items-center justify-between'>
                    <img src="" alt="" />
                    <BiX onClick={close} className='text-3xl h-6 text-black w-6  bg-white rounded-full absolute right-2' />
                    <div>
                    </div>
                </div>
                {/*nav list */}
                <div className='mt-6'>
                    <nav className=''>
                        <ul id='id' className='text-[18px] font-serif py-2'>
                            <li className=''><NavLink onClick={close} to={"/"}>Home</NavLink></li>
                            <li><NavLink onClick={close} to={"/donatoin"}>Donation</NavLink></li>
                            <li><NavLink onClick={close} to={"/events"}>Events</NavLink></li>
                            <li><NavLink onClick={close} to={"/pages"}>Pages</NavLink></li>
                            <li><NavLink onClick={close} to={"/gallery"}>Gallery</NavLink></li>
                            <li><NavLink onClick={close} to={"/blogs"}>Blogs</NavLink></li>
                            <li><NavLink onClick={close} to={"/contact"}>Contact</NavLink></li>
                        </ul>
                    </nav>
                </div>
                {/*nav search */}

                <div className='flex w-[100%] mx-auto bg-white  text-black rounded-lg items-center' >
                    <input placeholder='Search' className='w-[90%] p-1 py-3 h-full outline-none rounded-lg font-serif' type="text" name="" id="" />
                    <CiSearch className='w-[10%] text-2xl' />
                </div>
                <div className='text-[14px] my-auto text-center font-serif'>
                    Copy &copy; provided by saurabh kumar
                </div>
            </div>
        </>
    )
}

export default Resnav
