import React from 'react'
import Worker from '../assets/hero.png'
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import GppGoodIcon from '@mui/icons-material/GppGood';



export default function AuthLeft() {
  return (
    <div className='auth-left'>
        <img src={Worker} alt='Worker' className='worker-image'  style={{width:"95%"}}/>

        <div className="feature-container">
        <div className="feature">
          <LocalOfferIcon  sx={{ color: "#E9A010", fontSize: 45 }}/>
          <div>
            <h5>Best Prices</h5>
            <p>Get the best rates</p>
          </div>
        </div>

        <div className="feature">
          <LocalShippingIcon sx={{ color: "#198754", fontSize: 45 }}/>
          <div>
            <h5>Doorstep Pickup</h5>
            <p>Pickup from home</p>
          </div>
        </div>

        <div className="feature">
          <GppGoodIcon sx={{ color: "#198754", fontSize: 45 }}/>
          <div>
            <h5>Secure & Trusted</h5>
            <p>100% trusted</p>
          </div>
        </div>

      </div>
        
    </div>
  )
}
