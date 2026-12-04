import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HowItWork from '../components/HowItWork'
import Footer from '../components/Footer';


export default function Home() {
  return (
    <div>
        <Navbar />
        <Hero />
        <HowItWork/>
        <Footer/>
    </div>
  )
}
