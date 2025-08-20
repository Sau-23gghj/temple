import React from 'react'
import { NavLink } from 'react-router-dom'
import donataion from './Jsondata/donation.json'

const Blogs = () => {
  return (
    <>
       <div id='bg' className='w-[100%] h-[40vh]  flex justify-center items-center'>
        <div className='p-2  sm:left-[35%] text-white flex justify-center flex-col flex-wrap'>
          <h1 className='text-xl sm:text-3xl font-sans font-bold text-center'>Blog Page</h1>
          <ul className='mx-auto bg-white p-2 rounded-xl h-full text-black flex justify-between w-[150px] sm:w-[200px] items-center mt-4 flex-wrap'>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/">Home</NavLink>
            <div className='bg-[#FF921C] w-[20px] h-1 rounded-xl'></div>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/blogs">Blogs</NavLink>
          </ul>
        </div>
      </div>
      
      {/* blog */}
      <div className='max-w-[1300px]  rounded-3xl my-10 h-full mx-auto p-5 flex justify-around items-center flex-wrap' >
      {
        donataion.map((ele, index)=>{
          return(
            <div key={index} className='w-full h-full flex flex-col  px-2 box-border mt-8'>
              <img className='w-full h-[500px]  rounded-3xl p-2' src={ele.image} alt="" />
              <h1 className='font-bold text-2xl mt-1 text-left'>
                {ele.header}</h1>
              <p className='font-sans text-xl  text-justify my-2'>
                {ele.para}</p>
            </div>

          )
        })
      }

      
      </div>
    </>
  )
}

export default Blogs
