import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import donataion from './Jsondata/donation.json'
import { FaUser } from "react-icons/fa";

const Events = () => {
  const [time, setTime] = useState({
    year: "00",
    month: "00",
    days: "00",
    hours: "00",
    minutes: "00",

  })

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const year = now.getFullYear()
      const month =now.getMonth()
      const days =now.getDate()
      const hours =now.getHours()
      const minutes =now.getMinutes()
      setTime({
        year,
        month,
        days,
        hours,
        minutes,

      })
    }, 1000)
    return () => clearInterval(interval)

  }, [])


  return (
    <>
       <div id='bg' className='w-[100%] h-[40vh]  flex justify-center items-center'>
  
        <div className='p-2  sm:left-[35%] text-white flex justify-center flex-col flex-wrap'>
          <h1 className='text-3xl font-sans font-bold text-center'>Our Events</h1>
          <ul className='mx-auto bg-white p-2 rounded-xl text-black flex justify-between w-[200px] items-center mt-4'>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/">Home</NavLink>
            <div className='bg-[#FF921C] w-[20px] h-1 rounded-xl'></div>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/event">Events</NavLink>
          </ul>
        </div>
      </div>
      <div className='max-w-[1300px] mx-auto mt-10 p-2 box-border'>
        <h1 className=' font-[Exo 2", sans-serif]  text-4xl font-bold text-center'>Upcoming Events</h1>
        <div className='max-w-[1300px] gap-4   rounded-3xl h-full mx-auto p-5 flex justify-center items-center flex-wrap'>
          {/*inner box */}
          {
            donataion.map((element, index) => {
              return (<div key={index} className='w-[400px] h-full flex justify-center flex-col  p-4 box-border bg-white rounded-2xl border border-zinc-300  shadow-xl mt-10'>
                <img className='h-[170px] w-full rounded-xl' src={element.image} alt="" />
                {/* loading */}

                {/* heading */}
                <h1 className='font-bold font-sans text-2xl mt-4'>Buddha Purnima</h1>
                <p className='font-sans text-base '>The birth of Gautama Buddha  </p>
                {/* rating */}
                <h1 className='font-bold text-lg'>Join Festival</h1>
                <h1 className='font-bold text-lg mt-1'><FaUser className='inline text-sm' /> 1.25K</h1>
                <div>
                  <h1 className='font-bold text-xl'>Date & Time</h1>
                  <h1 className='text-[#FF921C] font-bold'>{`${time.days}-${time.month}-${time.year}| ${time.hours}:${time.minutes}`}</h1>
                </div>
                <button className='bg-[#FF921C] text-white rounded-2xl p-2 my-4 font-bold text-base'>
                  Participate now
                </button>
              </div>)
            })}

        </div>
      </div>
    </>
  )
}

export default Events
