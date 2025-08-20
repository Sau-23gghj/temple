import React from 'react'
import { NavLink } from 'react-router-dom'
import donataion from './Jsondata/donation.json'

const Donation = () => {
  return (
    <>
       <div id='bg' className='w-[100%] h-[40vh]  flex justify-center items-center'>
        <div className='p-2  sm:left-[35%] text-white flex justify-center flex-col flex-wrap'>
          <h1 className='text-3xl font-sans font-bold text-center'>Society Welfare Programme</h1>
          <ul className='mx-auto bg-white p-2 rounded-xl text-black flex justify-between w-[200px] items-center mt-4'>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/">Home</NavLink>
            <li className='bg-[#FF921C] w-[20px] h-1 rounded-xl'></li>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/donatoin">Donation</NavLink>
          </ul>
        </div>
      </div>
      {/* <div className='w-[100%] h-[40vh] bg-[url("https://t3.ftcdn.net/jpg/03/28/37/88/240_F_328378821_1RfcThCfBbHw03XKqwMP1YwqLOiAKC9B.jpg")] bg-no-repeat bg-cover bg-center flex justify-center items-center flex-col'>
    </div> */}
      {/* Donatation part */}
      <div className='max-w-[1300px] mx-auto mt-10 p-2 box-border'>
        <h1 className=' font-[Exo 2", sans-serif]text-2xl  md:text-4xl font-bold'>Our Donations Programme</h1>
        <div className='max-w-[1300px] gap-4   rounded-3xl h-full mx-auto p-5 flex justify-center items-center flex-wrap'>
          {/*inner box */}
          {
            donataion.map((element, index) => {
              return (<div key={index} className='w-[400px] h-full flex justify-center flex-col items-center p-4 box-border bg-white rounded-2xl border border-zinc-300  shadow-xl mt-10'>
                <img className='h-[250px] w-full rounded-xl' src={element.image} alt="" />
                {/* loading */}
                <div className='w-full h-3 bg-white rounded-xl border border-black mt-4 flex items-center p-1 shadow-3xl'>
                  <div className='w-[45%] bg-slate-600 font-extrabold h-2 rounded-xl relative'><sup className=' absolute left-[93%]'>45%</sup></div>
                </div>
                {/* heading */}
                <h1 className='font-bold font-sans text-2xl mt-4 text-center'>{element.header}</h1>
                <p className='font-sans text-base  text-center my-4'>{element.para}</p>
                {/* rating */}
                <div className='w-full flex justify-between my-4 '>
                  <h1 className='font-bold text-lg'>&#36;24,350 Raised</h1>
                  <h1 className='font-bold text-lg mt-1'>&#36;24,350 Raised</h1>
                </div>
                <button className='bg-[#FF921C] text-white rounded-2xl p-2 my-4 font-bold text-base'>Donate now</button>
              </div>)
            })}

        </div>
      </div>

    </>
  )
}

export default Donation
