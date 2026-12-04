import React from 'react'
import '../App.css';
import recycle from '../assets/recycle.png'

export default function categoriesHero() {
  return (
     <section className="category-banner">
        <div className="container">
          <div className='row align-items-center'>
            <div className='col-lg-7'>
             <h1>Select Scrap Categories</h1>
             <p>Choose the type of scrap you want to sell.</p>
            </div>
           <div className='col-lg-5 text-center'>
              <img src={recycle} alt='recycleImage' className="banner-img" />
            </div>
          </div>
          
        </div>
        </section>
  )
}
