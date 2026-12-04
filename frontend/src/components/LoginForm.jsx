
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";

export default function LoginForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        formData
      );

      // Save JWT Token
      localStorage.setItem("token", res.data.token);

      // Save User Details
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert(res.data.message || "Login Successful!");

      navigate("/");
    } catch (err) {
      console.error("Login Error:", err);

      alert(
        err.response?.data?.message ||
        "Login Failed. Please check your details or try again."
      );
    }
  };

  return (
    <form className="auth-card" onSubmit={handleLogin}>
      <h1 style={{ fontSize: "40px", fontWeight: "700", textAlign: "center" }}>
        <span style={{ color: "#2D6A4F" }}>Kabadi</span>
        <span style={{ color: "#E9A010" }}>Wala</span>
      </h1>

      <p
        style={{
          textAlign: "center",
          marginBottom: "50px",
          fontWeight: "bold",
        }}
      >
        Recycle Today, Better Tomorrow
      </p>

      <h2 style={{ color: "green" }}>Welcome Back!</h2>

      <p>
        Login to continue your journey <br />
        with{" "}
        <span style={{ color: "#0a703f", fontWeight: "bold" }}>
          KabadiWala
        </span>
      </p>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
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

      <div>
        <Link
          to="/forgot-password"
          style={{ textDecoration: "none", color: "#0a703f" }}
        >
          Forgot Password?
        </Link>
      </div>

      <button type="submit" className="login-btn">
        <LoginOutlinedIcon /> Login
      </button>

      <p className="mt-3">
        Don't have an account?
        <Link
          to="/signup"
          style={{ textDecoration: "none", color: "#0a703f" }}
        >
          {" "}Sign Up
        </Link>
      </p>
    </form>
  );
}
