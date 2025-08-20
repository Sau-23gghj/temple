import Carousel from './Home/Carousel';
import data from './Jsondata/data.json'
import point from "./Jsondata/point.json"
import event from './Jsondata/event.json'
import Countdown from './Countdown';
import Carousel2 from './Home/Carousel2';

const Home = () => {

  return (
    <>
      <div id='carusel'>
        <div className='text-white absolute left-[10%] top-[40%] font-sans box-border'>
          <h1 className=' text-xl md:text-2xl'>Welcome to Buddhism Life</h1>
          <h1 className='text-2xl md:text-5xl font-bold tracking-wider '>Following in <br /> the Buddha's <br /> Footsteps</h1>
          <h1 className='text-2xl'>Discover our community</h1>
        </div>
      </div>
      {/* Partners & Donors */}
      <div className='max-w-[1300px] mx-auto showdow-xl mt-6 px-2 overflow-hidden'>
        <h2 className='text-3xl font-serif'>Partners & Donors</h2>
        <div className='w-[100%] flex gap-4 justify-center mt-9'>
          {data.map((ele, index) => {
            return (
              <img key={index} className='w-[175px]' src={ele.image} alt="" />
            )
          })}
        </div>
      </div>
      {/* Special Class */}
     
        {/* carasors*/}
       <Carousel/>

      {/* Unique Points*/}
      <div className='bg-[rgba(236,164,39,0.15)] w-[100%] h-full flex flex-col justify-center items-center box-border'>
        <h1 className='text-[#FF921C] text-xl mt-5'>Unique Points</h1>
        <h1 className='text-3xl mt-4 font-sans font-bold'>Special Features</h1>
        <div className='w-full mt-5 h-full flex items-center flex-wrap justify-around'>
          {
            point.map((ele, index) => {
              return (<div key={index} className='w-[250px] mt-5 h-[300px] flex justify-center flex-col items-center relative'>
                <h1 className='h-10 w-10 absolute top-0 left-0 bg-[#FF921C] rounded-full text-2xl font-bold text-center'>{ele.id}</h1>
                <img className='w-[120px]' src={ele.image} alt="" />
                <h1 className='font-bold text-2xl mt-2 text-center'>{ele.header}</h1>
                <p className='font-sans text-base px-1 text-center'>{ele.para}</p>
              </div>

              )
            })
          }
        </div>
      </div>
      <Countdown/>
      <div className='max-w-[1300px]  bg-[#e9ecef] rounded-3xl mt-10 h-full mx-auto p-5 flex justify-around items-center flex-wrap' >
      {
        event.map((ele, index)=>{
          return(
            <div key={index} className='w-[300px] h-[400px] flex justify-center flex-col items-center px-2 box-border'>
              <img className='w-full rounded-3xl p-2' src={ele.image} alt="" />
              <h1 className='font-bold text-2xl mt-1 text-center'>
                {ele.header}</h1>
              <p className='font-sans text-xl  text-center my-2'>
                {ele.para}</p>
              <button className='bg-[#FF921C] text-white rounded-xl px-3 py-1 font-bold text-xl'>Buy Ticket</button>
            </div>

          )
        })
      }

      
      </div>
       <Carousel2/>
    </>
  )
}

export default Home

