// import React from "react";
// import { Link } from "react-router-dom";


// function SignupForm() {
//   return (

// <div className="auth-card">

//   <h1 style={{fontSize:"40px", fontWeight:"700", textAlign:"center"}}>
//           <span style={{color:"#2D6A4F"}}>Kabadi</span>
//           <span style={{color:"#E9A010"}}>Wala</span>
//         </h1>
//         <p style={{textAlign:"center", marginBottom:"20px",fontWeight:"bold"}}>Recycle Today, Better Tomorrow</p>
       

// <h2 style={{color: "green"}}>Create Account</h2>
// <p>Join <span style={{color:"#0a703f", fontWeight:"bold"}}>KabadiWala</span> and start earning <br/>by recycle scrap</p>

// <input
// type="text"
// placeholder="Full Name"
// />

// <input
// type="email"
// placeholder="Email"
// />

// <input
// type="tel"
// placeholder="Phone"
// />

// <input
// type="password"
// placeholder="Password"
// />

// <input
// type="password"
// placeholder="Confirm Password"
// />


// <button className="login-btn">  
//   Sign Up
// </button>

// <p>

// Already have account?

// <Link to="/login" style={{textDecoration:"none", color:"#0a703f"}}>  Login  </Link>

// </p>

// </div>

//   );
// }

// export default SignupForm;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function SignupForm() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        }
      );

      alert(res.data.message);

      navigate("/login");

    } catch (err) {

      alert(err.response?.data?.message || "Signup Failed");

    }
  };

  return (

    <form className="auth-card" onSubmit={handleSubmit}>

      <h1 style={{ fontSize: "40px", fontWeight: "700", textAlign: "center" }}>
        <span style={{ color: "#2D6A4F" }}>Kabadi</span>
        <span style={{ color: "#E9A010" }}>Wala</span>
      </h1>

      <p style={{ textAlign: "center", marginBottom: "20px", fontWeight: "bold" }}>
        Recycle Today, Better Tomorrow
      </p>

      <h2 style={{ color: "green" }}>Create Account</h2>

      <p>
        Join <span style={{ color: "#0a703f", fontWeight: "bold" }}>KabadiWala</span>
        <br />
        Start earning by recycling scrap
      </p>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange}
        required
      />

      <button type="submit" className="login-btn">
        Sign Up
      </button>

      <p>
        Already have an account?
        <Link
          to="/login"
          style={{ textDecoration: "none", color: "#0a703f" }}
        >
          {" "}Login
        </Link>
      </p>

    </form>
  );
}

export default SignupForm;