import React from 'react'
import logo from '../assets/logo.png';
import background from '../assets/background.png'
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export default function Footer() {
  return (
   <footer   className="footer"
  style={{
    backgroundImage: `url(${background})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}>
    <div className='container border-top mt-5'>
        <div className='row mt-5'>
            <div className='col'>
                <img src={logo} style={{width:"50%"}}/>
                    <p> &copy; 2010 - 2025, KabadiWala Ltd.<br></br>All rights reserved.</p>
                    <a href=''><FacebookIcon  sx={{ color: "#1877F2", fontSize: 28 }} className="me-2"/></a>
                    <a href=''><InstagramIcon sx={{ color: "#E1306C", fontSize: 28 }} className="me-2"/></a>
                    <a href=''><XIcon sx={{ color: "#000000", fontSize: 28 }} className="me-2"/></a>
                    <a href=''><WhatsAppIcon sx={{ color: "#198754", fontSize: 28 }} className="me-2"/></a>
                    
            </div>
             <div className='col'  id='fotter-Underline'>
                <p>Quick Links</p>
                    <a href=''> Home </a><br></br>
                    <a href=''>About Us</a><br></br>
                    <a href=''>How It Work</a><br></br>
                    <a href=''>Sell Scrap</a><br></br>
                    <a href=''>Live Rates</a><br></br>
                    <a href=''>Blog</a><br></br>
                    <a href=''>Contact Us</a><br></br>
             </div>
             <div className='col'  id='fotter-Underline'>
                <p>For Users</p>
                    <a href=''> Book a Pickup </a><br></br>
                    <a href=''>How It Work</a><br></br>
                    <a href=''>Scrap Categories</a><br></br>
                    <a href=''>Refer & Earn</a><br></br>
                    <a href=''>Support</a><br></br>
             </div>
             <div className='col'  id='fotter-Underline'>
                <p>For Collectors</p>
                    <a href=''> Become a Collector </a><br></br>
                    <a href=''>Collector Login</a><br></br>
                    <a href=''>Collector App</a><br></br>
                    <a href=''>Earings</a><br></br>
                    <a href=''>Help Center</a><br></br>
             </div>
        </div>
        <div className='mt-5 text-muted' style={{fontSize:"14px"}}>
           <p>KabadiWala is India's trusted scrap collection platform that makes recycling simple,
             rewarding, and eco-friendly. Schedule a pickup, sell your recyclable waste, receive instant payment, 
             and contribute to a cleaner, greener future.</p>
             <p>Our Mission<br></br>
              To encourage responsible waste management by providing convenient doorstep scrap collection,
               fair pricing, and sustainable recycling solutions that benefit both people and the planet.</p>
             </div>
    </div>

   </footer>
  )
}
