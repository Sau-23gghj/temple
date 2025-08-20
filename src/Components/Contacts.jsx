import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { MdContactPhone } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";

const Contacts = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  })
  const HandleChange =(e)=>{
    const {name, value}=e.target;
    setData((pre)=>({...pre,[name]:value}))
  }
  const submit = (e) => {
    e.preventDefault()
    alert("Success your enqury!")
    setData({
      name: "",
      email: "",
      phone: "",
      message: ""
       
    })
}
  return (
    <>
      <div id='bg' className='w-[100%] h-[40vh]  flex justify-center items-center'>
        <div className='p-2  sm:left-[35%] text-white flex justify-center flex-col flex-wrap'>
          <h1 className='text-3xl font-sans font-bold text-center'>Contact Us</h1>
          <ul className='mx-auto bg-white p-2 rounded-xl text-black flex justify-between w-[200px] items-center mt-4'>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/">Home</NavLink>
            <div className='bg-[#FF921C] w-[20px] h-1 rounded-xl'></div>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/contact">contacts us</NavLink>
          </ul>
        </div>
      </div>
      <div className='max-w-[1300px] h-[80vh] mx-auto mt-10'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d28653.988799175153!2d85.8730422190483!3d26.139738785412934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sshyama%20mandir%20darbhanga!5e0!3m2!1sen!2sin!4v1735577538670!5m2!1sen!2sin" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" className='w-full h-full'></iframe>
      </div>
      {/* contact form */}
      <div className='max-w-[1300px] mx-auto  mt-10 flex justify-between flex-wrap p-4 h-full'>

        <div className=' w-[100%] md:w-[45%]'>
          <h1 className='px-2 text-2xl font-sans font-bold text-[#FF921C]'>Leave Us a Message</h1>
          <form onSubmit={submit} className='flex flex-col mt-4 p-2 gap-6' action="">
            <input className='w-full  px-2 py-4  bg-[rgb(232,232,232)] rounded-2xl shadow-xl outline-none'
              type="text"
              placeholder="Your Name"
              name="name"
              required
              value={data.name}
              onChange={HandleChange}
              id="" />
            <input className='w-full  px-2 py-4  bg-[rgb(232,232,232)] rounded-2xl shadow-xl outline-none'
              type="email"
              placeholder='Your Email'
              name='email'
              required
              value={data.email}
              onChange={HandleChange}
            />
            <input className='w-full  px-2 py-4  bg-[rgb(232,232,232)] rounded-2xl shadow-xl outline-none'
              type="number"
              name="phone"
              required
              value={data.phone}
              placeholder="Your Phone"
              onChange={HandleChange}
              id="" />
            <textarea className='w-full  px-2 py-4  bg-[rgb(232,232,232)] rounded-2xl shadow-xl outline-none'
              type="message"
              name="message"
              placeholder='message'
              required
              value={data.message}
              onChange={HandleChange}
              id="" />
            <button className='w-[200px]  mx-auto p-3 rounded-xl shadow-xl outline-none bg-[#FF921C] text-white font-bold'>Send Request</button>


          </form>
        </div>

        {/* right div */}
        <div className=' w-[100%] md:w-[45%] p-2'>
          <h1 className=' text-3xl font-sans font-bold'>Get in Touch</h1>
          <p className='text-lg font-sans mt-4'>All Contact Info are in this page. You can found the relevant.</p>


          <h1 className='text-2xl font-sans font-bold mt-4'> <span ><MdContactPhone className='inline px-1 text-3xl' /></span>Contact Information</h1>


          <Link to="tel:1234567890" className='block text-xl font-sans font-bold  mt-4 '><span><FaPhoneAlt className='inline px-1 text-3xl ' /></span> 6287847680</Link>
          <Link to="mailto:support@example.com" className='block text-xl font-sans font-bold  mt-4 '><span><MdOutlineEmail className='inline px-1 text-3xl ' /></span>sauravkumar14059@gmail.com</Link>

          <p className='block text-xl font-sans   mt-4 '><span><FaMapMarkerAlt className='inline px-1 text-3xl ' /></span>New Park Avenue, West-7 Street, New Del</p>
        </div>
      </div>
    </>
  )
}

export default Contacts
