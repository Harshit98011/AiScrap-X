import "./App.css";
import { Routes, Route } from "react-router-dom";
import Categories from "./pages/Categories";
import Home from "./pages/Home";
import Quantity from './pages/Quantity'
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import './CSS/auth.css';
import Address from "./pages/Address";
import SchedulePickup from "./pages/SchedulePickup";
import BookingSummary from "./pages/BookingSummary";
import HowItWorks from "./pages/nav-howItWork";
import AboutUs from "./pages/AboutUs";



function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/categories" element={<Categories />} />
       <Route path="/quantity" element={<Quantity />} />
       <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/address" element={<Address />} />
      <Route path="/schedule-pickup" element={<SchedulePickup />} />
      <Route path="/booking-summary" element={<BookingSummary />}/>
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/AboutUs" element={<AboutUs />} />
    </Routes>
  );
}

export default App;