import React from 'react'
import { NavLink,Link } from 'react-router-dom'
import { FaPhoneAlt } from "react-icons/fa";


const Footer = () => {
  return (
    <>
    <footer className='my-auto'>

      <div className='max-w-[1400px] mx-auto flex flex-wrap md:grid md:grid-cols-10 p-4 h-full box-border'>
        {/* left div */}
        <div className=' col-span-4  bg-white flex flex-col p-2 h-full box-border'>
          {/* logo */}
          <div className='mt-4'>
            <img src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/brand.png" alt="" />
          </div>
          {/* paragraph */}
          <div className='mt-4'>
            <p className='text-lg font-sans'>Different Buddhists believe different things, consectetur adipiscing elit. Morbi fringilla dolor sed arcu cursus, id interdum dolor sagittis. Class aptent taciti</p>
          </div>
          {/* heading */}
          <div className='mt-8'>
            <h1 className='font-sans font-bold text-2xl'>Multiple Payment Option</h1>
          </div>
          {/* icons */}
          <div className='flex justify-between mt-6'>
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/visa.png" alt="" />
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/mastercard.png" alt="" />
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/upi.png" alt="" />
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/paypal.png" alt="" />

          </div>
        </div>
        {/* center div */}
        <div className='col-span-3 flex justify-between box-border p-2'>
          {/* first div */}
          <div>
            <h1 className='font-bold text-xl font-sans py-4'>Site Links</h1>
            <ul id='ul' >
              <li><NavLink to={"/"}>Home</NavLink></li>
              <li><NavLink to={"/about"}  >About Us </NavLink></li>
              <li><NavLink to={"/donatoin"} >Donations </NavLink></li>
              <li><NavLink to={"/events"}>Events</NavLink></li>
              <li><NavLink to={"/monks"}>Monks</NavLink></li>
              <li><NavLink to={"/gallery"}>Gallery</NavLink></li>
            </ul>
          </div>
          {/* second div */}
          <div>
            <h1 className='font-bold text-xl font-sans p-4' >Support</h1>
            <ul id='ul' className='px-4'>
              <li><NavLink to={"/privacy"}>Privacy</NavLink></li>
              <li><NavLink to={"/contact"}  >Contact </NavLink></li>
              <li><NavLink to={"/faq"} >FAQ </NavLink></li>
              <li><NavLink to={"/ourvoluteers"}>Our Volunteers</NavLink></li>
              <li><NavLink to={"/about"}>About Us</NavLink></li>
              <li><NavLink to={"/service"}>Services</NavLink></li>
            </ul>
          </div>
        </div>
        {/* right div */}

        <div className='col-span-3 box-border p-2'>
          <h1 className='font-bold text-xl font-sans py-4'>Quick Contact</h1>
          <Link to="tel:1234567890" className='block text-xl font-sans font-bold  mt-4 '><span><FaPhoneAlt className='inline px-1 text-5xl ' /></span> 6287847680</Link>
          <h1 className='font-bold text-xl font-sans py-4'>
            Connect with us
          </h1>
 <div className='flex justify-between mt-6'>
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/visa.png" alt="" />
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/mastercard.png" alt="" />
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/upi.png" alt="" />
            <img className='w-[50px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/payments/paypal.png" alt="" />

          </div>
        </div>
      </div>
        <h1 className='mx-auto text-center my-11'>&copy; Copyright 2024 by Buddhism Life, All rights reserved.</h1>
    </footer>
    </>
  )
}

export default Footer
