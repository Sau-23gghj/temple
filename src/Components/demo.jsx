// {/* <div className='flex flex-col mt-10  h-[50vh] justify-center'>
// <div className='w-[100%] flex  items-center border-box overflow-hidden gap-4 p-3 border-box '>
//   {/*inner box carousors */}
//   {
//     slide.map((ele, index) => {
//       return (<div key={index} className={`w-[100%] md:w-[410px] h-[160px] flex justify-center border  border-[#FF921C]  rounded-xl bg-white  shrink-0 duration-500 ${slider ? " translate-x-[-1278px]" : 'translate-x-0'}`}>
//         <div className='flex  items-center'>
//           {/*imgge */}
//           <div className=' w-[200px] h-[100%] flex items-center p-2'>
//             <img className='rounded-xl w-[100%] h-[100%]' src={ele.image} alt="" />
//           </div>
//           <div>
//             <h1 className='text-2xl font-sans font-bold'>{ele.header}</h1>
//             <p className='text-sm font-sans'>{ele.para}</p>
//             <button className='bg-[#FF921C] px-2 py-1 font-bold font-sans rounded-xl m-2'>join class</button>
//           </div>
//         </div>
//       </div> ) })  }
// </div>
//       <div className='mx-auto flex gap-1 mt-2'>
//         <button onClick={next} className={`w-5 h-5 flex justify-center items-center ${slider?"bg-white shadow-2xl":"none"}`}>
//           <div className='w-3 h-3 rounded-full bg-slate-400' ></div>
//         </button>
//         <button onClick={preve} className={`w-5 h-5  flex justify-center items-center  ${slider?"none":"bg-white shadow-2xl"}`}>
//           <div className='w-3 h-3 rounded-full bg-slate-400' ></div>
//         </button>
//       </div>
// </div> */}
// https://demo.templatemonster.com/demo/460400.html?_gl=1*1i9w6si*_gcl_au*MTI4NDI2OTMwOC4xNzM1MDIxNDYy*_ga*MTUzNjkwNDY2Mi4xNzM1MDIxNDU5*_ga_FTPYEGT5LY*MTczNTAyMTQ1OC4xLjEuMTczNTAyMTQ4MS4zNy4wLjA
 {/* Partners & Donors */}
 <div className='max-w-[1300px] mx-auto showdow-xl mt-6 px-5'>
 <h2 className='text-3xl font-serif'>Partners & Donors</h2>
 <div className='w-[100%] flex gap-4 justify-center mt-9'>
   {data.map((ele, index) => {
     return (
       <img key={index} className='w-[175px]' src={ele.image} alt="" />
     )
   })}
 </div>
</div>