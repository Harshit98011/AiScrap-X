import React from 'react'
import '../App.css';
import VerifiedIcon from '@mui/icons-material/Verified';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import RecyclingIcon from '@mui/icons-material/Recycling';
import background from "../assets/background.png";
import truck from "../assets/hero.png";

import {useNavigate} from "react-router-dom";




export default function Hero() {
  const navigate = useNavigate();
  return (
    <div className='container mt-5'>
        <div className='row'>
            <div className=' heading col-lg-6'>
                <h1>Trun Your Scrap
                    Into Cash - at Home
                </h1>
                <p>Book a Pickup and get Paid instantly
                    by our verified collectors.
                </p>

                <div className=' d-flex gap-4 mt-4'>
                <button  type="button" class="btn btn-success" 
                onClick={() => navigate("/categories")}>
                  Book Pickup
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>
                <button type="button" class="btn btn-outline-success">View Live Rates</button>
                </div>

              <div className=" d-flex align-items-center gap-4 mt-4">
                <span className="d-flex align-items-center">
                <VerifiedIcon sx={{ color: "#198754", fontSize: 28 }}className="me-2" />
                Verified Collectors
               </span>
               <span>|</span>

               <span className="d-flex align-items-center">
               <CurrencyRupeeIcon sx={{ color: "#198754", fontSize: 28 }} className="me-2" />
               Instant Payments
               </span>
               <span>|</span>

                <span className="d-flex align-items-center">
                <RecyclingIcon sx={{ color: "#198754", fontSize: 28 }} className="me-2" />
                Eco Friendly
               </span>
               
            </div>
               
            </div>
            
             <div className='image-container col-lg-6'>
                 <img src={background} alt="Background" className="bg-image" />
                 <img src={truck} alt="Truck" className="overlay-image" />
             </div>

        </div>

    </div>
  )
}


