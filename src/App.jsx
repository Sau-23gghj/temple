import React from 'react'
import Home from './Components/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './Components/Header'
import Donation from './Components/Donation'
import Events from './Components/Events'
import About from './Components/About'
import Gallery from './Components/Gallery'
import Blogs from "./Components/Blogs"
import Contacts from "./Components/Contacts"
import Footer from './Components/Footer'

import "../src/App.css"

const App = () => {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path='/' element={<Home />}>
            <Route index element={<Home />} />
          </Route>
          <Route path='/donatoin' element={<Donation/>}/>
          <Route path='/events' element={<Events/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/gallery' element={<Gallery/>}/>
          <Route path='/blogs' element={<Blogs/>}/>
          <Route path='/contact' element={<Contacts/>}/>
          <Route path='*' element={"Not Found"}/>
        </Routes>
        <Footer/>
      </Router>
    </>
  )
}

export default App
