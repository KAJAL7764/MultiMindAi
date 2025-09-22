import React from 'react'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero'
import AI from '../component/AI'
import Testimonial from '../component/Testimonial'
import Plan from '../component/Plan'
import Footer from '../component/Footer'

export default function Home() {
  return (
    <div>
   <Navbar/>
   <Hero/>
   <AI/>
    <Testimonial/>
    <Plan/>
    <Footer/>
    </div>
  )
}
