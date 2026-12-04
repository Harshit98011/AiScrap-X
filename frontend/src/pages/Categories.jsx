import React from 'react'
import Navbar from '../components/Navbar'
import CategoriesHero from '../components/categoriesHero'
import Cards from '../components/cards'
import Footer from '../components/Footer'


export default function Categories() {
 
  return (
    
    <div>
       <Navbar />
       <CategoriesHero/>
       <Cards/>
       <Footer/>
    </div>
  )
}
