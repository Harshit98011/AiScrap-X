// import React from 'react'
// import logo from '../assets/logo.png';
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";

// export default function Navbar() {

// const navigate = useNavigate();

// const isLoggedIn = localStorage.getItem("isLoggedIn") === true;

// const handleLogout = () => {
//   localStorage.removeItem("isLoggedIn");
//   navigate("/");
// };



//   return (
//     <div>
//       <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2">
//   <div className="container">

//     <a className="navbar-brand d-flex align-items-center" href="http://localhost:3000/">
//       <img src={logo} alt="KabadiWala Logo" className="logo-img" />
//     </a>

//     <button
//       className="navbar-toggler"
//       type="button"
//       data-bs-toggle="collapse"
//       data-bs-target="#navbarNav"
//     >
//       <span className="navbar-toggler-icon"></span>
//     </button>

//     <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
//       <ul className="navbar-nav align-items-center gap-lg-4">
//         <li className="nav-item">
//           <a className="nav-link" href="http://localhost:3000/">Home</a>
//         </li>

//         <li className="nav-item">
//           <a className="nav-link" href="#">Live Rate</a>
//         </li>

//         <li className="nav-item">
//           <a className="nav-link" href="#">How It Works</a>
//         </li>

//         <li className="nav-item">
//           <a className="nav-link" href="#">About Us</a>
//         </li>

//         <li className="nav-item">
//           {/* <button className="btn btn-success px-4">
//             <Link to="/login"
//              style={{textDecoration:"none", color:"white"}}>
//             Login / Sign Up
//             </Link>
//           </button> */}
//           {isLoggedIn ? (
//            <button className="btn btn-outline-danger" onClick={handleLogout}>
//            Logout
//            </button>
//            ) : (
//            <button
//            className="btn btn-success"
//             onClick={() => navigate("/login")}
//             >
//            Login
//            </button>
//            )}

//         </li>
//       </ul>
//     </div>

//   </div>
// </nav>
//     </div>
//   )
// }


import React from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  // Check if token exists
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logout Successfully");

    navigate("/");

    window.location.reload();

  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2">
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center" to="/">
          {/* <img src={logo} alt="KabadiWala Logo" className="logo-img" /> */}
          <h1 style={{ fontSize: "40px", fontWeight: "700", textAlign: "center" }}>
        <span style={{ color: "#2D6A4F" }}>AI</span>
        <span style={{ color: "#E9A010" }}>Scrap </span>
        <span style={{ color: "#656116" }}>X</span>
      </h1>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav align-items-center gap-lg-4">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/live-rate">
                Live Rate
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/how-it-works">
                How It Works
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/AboutUs">
                About Us
              </Link>
            </li>

            <li className="nav-item">

              {isLoggedIn ? (

                <button
                  className="btn btn-outline-danger px-4"
                  onClick={handleLogout}
                >
                  Logout
                </button>

              ) : (

                <button
                  className="btn btn-success px-4"
                  onClick={() => navigate("/login")}
                >
                  Login / Sign Up
                </button>

              )}

            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}