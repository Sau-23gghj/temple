import React, { useEffect, useState } from 'react'
const endDate = new Date("2025-01-01T00:00:00");
const Countdown = () => {
    const [countdown, setCountdown] = useState({
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00"
    })

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date()
            const duration = typeof endDate === "number" ? endDate - now : endDate.getTime() - now;

            const days = String(Math.floor(duration / (1000 * 60 * 60 * 24))).padStart(2, "0")
            const hours = String(Math.floor(duration % (1000 * 60 * 60 * 24) / (1000 * 60 * 60))).padStart(2, "0")
            const minutes = String(Math.floor(duration % (1000 * 60 * 60) / (1000 * 60))).padStart(2, "0")
            const seconds = String(Math.floor(duration % (1000 * 60) / (1000))).padStart(2, "0")

            setCountdown({
                days,
                hours,
                minutes,
                seconds,
            })
        }, 1000)
     return  ()=>  clearInterval(interval)

    }, [endDate])
    return (

        <>
        <div className='max-w-[1300px] mt-8 mx-auto h-full items-center bg-white  flex justify-between flex-wrap px-2  box-border'>
            <div>
               <h1 className='text-[#FF921C] text-xl font-sans font-bold'>Upcoming Events</h1> 
               <h1 className=' text-3xl font-sans my-4 font-bold' >Next Events</h1>
            </div>
            <div className='sm:flex justify-center flex gap-2 md:gap-5 box-border '>
                <div className='w-12 h-12 sm:w-20 sm:h-20 md:h-20 bg-white shadow-xl flex flex-col justify-center items-center sm:p-1 rounded-full '>
                <h1 className='font-bold text-xl text-[#FF921C]'>{countdown.days}</h1>
                <h1 className='text-base font-sans  font-bold'>Days</h1>
                </div>
                <div className='w-12 h-12 sm:w-20 sm:h-20 md:h-20 bg-white shadow-xl flex flex-col justify-center items-center rounded-full '>
                <h1 className='font-bold text-xl text-[#FF921C]'>{countdown.hours}</h1>
                <h1 className='text-base font-sans  font-bold'>HRS</h1>
                </div>
                <div className='w-12 h-12 sm:w-20 sm:h-20 bg-white shadow-xl flex flex-col justify-center items-center rounded-full'>
                <h1 className='font-bold text-xl text-[#FF921C]'>{countdown.minutes}</h1>
                <h1 className='text-base font-sans  font-bold'>MIN</h1>
                </div>
                <div className='w-12 h-12 sm:w-20 sm:h-20 md:h-20 bg-white shadow-xl flex flex-col justify-center items-center rounded-full'>
                <h1 className='font-bold text-xl text-[#FF921C]'>{countdown.seconds}</h1>
                <h1 className='text-base font-sans  font-bold'>SEC</h1>
                </div>
            </div>
        </div>
            {/* */}
        </>
    )
}

export default Countdown
