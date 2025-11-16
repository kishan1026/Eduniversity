import React from 'react'
import "./App.css"
import Navbar from './components/Navbar'
import Hero from './components/Hero/Hero'
import Program from './components/Programs/Program'
import Title from './components/Title/Title'
import About from './components/About/About'
import Campus from './components/Campus/Campus'
import Testimonial from './components/Testimonial/Testimonial'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <div className='container'>
    <Title para="Our Campus" title="What we offer"/>
    <Program/>
    <About/>
    <Title para="Gallery" title="Campus Photos"/>
    <Campus/>
    <Title para="TESTIMONIALS" title="What Student Says"/>
    <Testimonial/>
    <Title para="Contact us" title="Get in Touch"/>
    <Contact/>
    <Footer/>
    </div>
    
    
    </>
  )
}
