import React from 'react'

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slide from "../Jsondata/slide1.json"

const Carousel = () => {
    const settings = {

        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 3,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              initialSlide: 2
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1
            }
          }
        ]
      };
    
  return (
    <>
     <div className='max-w-[1300px] mx-auto mt-10 p-2 box-border'>
        <h1 className='text-[#FF921C] font-sans  text-2xl font-bold'>Special Class</h1>
        <h1 className='font-sans text-3xl font-bold w-[100%]'>Upcoming Programs</h1>
       <div className='max-w-[1300px] flex flex-col h-[40vh] justify-center box-border'>
          {/*inner box carousors */}
          <Slider {...settings}>
            {
              slide.map((ele, index) => {
                return (<div key={index} className={`w-[400px] h-[170px] flex justify-center border  border-[#FF921C] shadow-sm  rounded-xl bg-white box-border `}>
                  <div className='flex  items-center'>
                    {/*imgge */}
                    <div className=' w-[200px] h-[100%] flex items-center p-2'>
                      <img className='rounded-xl w-[100%] h-[100%]' src={ele.image} alt="" />
                    </div>
                    <div>
                      <h1 className='text-2xl font-sans font-bold'>{ele.header}</h1>
                      <p className='text-sm font-sans'>{ele.para}</p>
                      <button className='bg-[#FF921C] px-2 py-1 font-bold font-sans rounded-xl m-2'>join class</button>
                    </div>
                  </div>
                </div>)
              })
            }
          </Slider>
        </div>
        </div>
    </>
  )
}

export default Carousel
