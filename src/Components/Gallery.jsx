import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import gallery from "../Components/Jsondata/gallery.json"

const Gallery = () => {
  const [text, setText] = useState(false)
  const showtext = () => {
    setText((prev) => !prev);
  }
  return (
    <>
      <div id='bg' className='w-[100%] h-[40vh]  flex justify-center items-center'>
        <div className='p-2  sm:left-[35%] text-white flex justify-center flex-col flex-wrap'>
          <h1 className='text-3xl font-sans font-bold text-center'>Buddha Gallery</h1>
          <ul className='mx-auto bg-white p-2 rounded-xl h-full text-black flex justify-between w-[150px] sm:w-[200px] items-center mt-4 flex-wrap'>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/">Home</NavLink>
            <div className='bg-[#FF921C] w-[20px] h-1 rounded-xl'></div>
            <NavLink className="text-[16px] text-[#FF921C] font-sans font-bold" to="/gallery">Gallery</NavLink>
          </ul>
        </div>
      </div>
      {/* Main div of gallery */}
      <div className='max-w-[1300px] mx-auto mt-10'>
        <h1 className='text-[#FF921C] text-xl font-sans font-bold'>Events Gallery</h1>
        <h1 className='text-4xl font-sans font-bold my-5'>Festival & Celebration Gallery</h1>
      </div>
      {/* gallery div */}
      <div className='max-w-[1300px] mx-auto h-full flex flex-wrap gap-5 my-8  justify-center'>
        {/* galley */}
        {
          gallery.map((element) => {
            return (<div key={element.id} className='w-[400px] h-[250px] rounded-2xl relative '>
              <img onMouseOver={showtext} className='w-full h-full rounded-2xl' src={element.image} alt=""/>
              {/* Festival name */}
              <div className={`absolute top-[60%] left-[10%]  duration-700 ${text ? 'block' : 'hidden'}`}>
                <h1 className='text-white text-2xl  font-sans' >{element.title}</h1>
                <h1 className='text-[#FF921C] text-lg font-sans font-bold'>{element.festival}</h1>
              </div>
            </div>

            )
          })
        }

      </div>
    </>
  )
}

export default Gallery
