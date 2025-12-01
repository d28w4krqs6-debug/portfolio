import React from 'react'
import Navbar from '../Components/Navbar'
import Add from '../Components/Add'
import Intro from '../Components/Intro'
import Write from '../Components/Write'
import Btn from '../Components/Btn'
import Hero from '../Components/Hero'
import Services from '../Sections/Services'
import Accordion from '../Sections/Accordion'
import { AccordionData } from '../constants/AccordionData'
function Home() {
  return (
    <div className='bg-black min-h-screen w-full'>
      <Navbar/>
      <Add/>
      <Intro/>
      <Write/>
      <Btn/>
      <Hero/>
      <Services/>
      <Accordion/>
    </div>
  )
}

export default Home
