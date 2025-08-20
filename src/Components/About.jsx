import React from 'react'

import { NavLink, useNavigate } from 'react-router-dom'

const About = () => {
  return (
    <>
      <div id='bg' className='w-[100%] h-[40vh]  flex justify-center items-center'>
        <div className='p-2  sm:left-[35%] text-white flex justify-center flex-col flex-wrap'>
          <h1 className='text-3xl font-sans font-bold text-center'>Contact Us</h1>
          <ul className='mx-auto bg-white p-2 rounded-xl text-black flex justify-between w-[200px] items-center mt-4'>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/">Home</NavLink>
            <div className='bg-[#FF921C] w-[20px] h-1 rounded-xl'></div>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/about">About Us</NavLink>
          </ul>
        </div>
      </div>
      {/* parent div */}

      <div className='max-w-[1300px] mx-auto  mt-10 flex justify-between flex-wrap p-4 h-[full]'>
        <h1 className='px-2 text-xl font-sans font-bold text-[#FF921C]'>Buddhism Life</h1>
        {/* inner div parents */}
        <div className='flex justify-between flex-wrap h-full gap-5 mt-5'>
          <div className='w-full h-full md:w-[55%]'>
            <h1 className='text-3xl font-sans font-bold '>We Focus on Early Buddhism</h1>
            <p className=' text-base md:text-lg font-sans mt-4'>In addition, Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit. Heal the earth, and create the conditions for world peace. Donec eget est ac turpis faucibus tincidunt quis bibendum enim. Aliquam id tincidunt tortor. Curabitur sed leo sit amet neque molestie fringilla a nec enim. Nullam vitae lacinia est. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. In faucibus, magna ac.</p>
            {/* corevalu and lifegoal */}
            <div className='w-full h-full flex justify-between flex-wrap  p-2 mt-4'>
              {/* corevalue */}
              <div className='flex flex-wrap h-full mt-4  items-center'>
                <div className='px-2'>
                  <h1 className='  text-2xl font-sans' >Core Values</h1>
                  <p className='font-bold text-right text-sm'>ACEDEMY</p>
                </div>
                <img className='w-[40px] h-[40px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/icons/about01.png" alt="" />
              </div>
              {/* life goals */}
              <div className='flex flex-wrap h-full  items-center mt-4'>
                <div className='px-2'>
                  <h1 className='  text-2xl font-sans'>
                  Life's Goals</h1>
                  <p className='font-bold text-right text-sm'>EXPERTS</p>
                </div>
                <img className='w-[40px] h-[40px]' src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/icons/about02.png" alt="" />
              </div>
              <div>

              </div>
            </div>
            <button className='w-[200px]  mx-auto p-3 rounded-xl shadow-xl outline-none bg-[#FF921C] text-white font-bold mt-10'>Learn More</button>
          </div>
          {/* Second div */}
          <div className='  w-full md:w-[35%] h-[400px] bg-[#FF921C]  flex justify-center  items-center rounded-xl'><img className="w-full h-full" src="https://themeslay.com/preview/items/HTML-Websites/Buddhism-Life/assets/images/section/about-pic.png" alt="" /></div>
        </div>
      </div>
    </>
  )
}

export default About
