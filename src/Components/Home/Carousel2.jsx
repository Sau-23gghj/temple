import React from 'react'

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slide from "../Jsondata/slide1.json"

const Carousel2 = () => {
    const settings = {

        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 3,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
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
    <div className='w-[100%] h-[100vh] bg-[#FF921C]'>

     <div className='max-w-[1300px] h-full mx-auto mt-10 p-2 box-border flex flex-col  justify-center'>
        <h1 className='text-white  font-sans  text-2xl font-bold'>Special Class</h1>
        <h1 className='font-sans text-3xl font-bold w-[100%]'>Upcoming Programs</h1>
       <div className='w-full flex flex-col mt-8 justify-center box-border'>
          {/*inner box carousors */}
          <Slider {...settings}>
            {
              slide.map((ele, index) => {
                return (<div key={index} className={`w-[250px] h-[400px] flex justify-center border  border-[#FF921C] shadow-sm  rounded-xl bg-white box-border `}>
                  <div className=' w-[100%] h-[100%] box-border relative'>
                    {/*imgge */}
                    <img className='w-[100%] h-[100%] rounded-xl ' src={ele.image} alt="" />
                    <h1 className=' absolute left-[35%] top-[80%] font-sans font-bold text-xl text-white '>Day loght</h1>
                    <h1 className=' absolute left-[17%] top-[87%] font-sans  text-lg text-white' >Squad Women's Champion</h1>
                    
                    {/* <div>
                      <h1 className='text-2xl font-sans font-bold'></h1>
                      <p className='text-sm font-sans'>{ele.para}</p>
                      <button className='bg-[#FF921C] px-2 py-1 font-bold font-sans rounded-xl m-2'>join class</button>
                    </div> */}
                  </div>
                </div>)
              })
            }
          </Slider>
        </div>
        </div>
            </div>
    </>
  )
}

export default Carousel2

// import React from 'react'

// const Carousel2 = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default Carousel2
