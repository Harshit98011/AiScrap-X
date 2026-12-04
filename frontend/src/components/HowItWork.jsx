import React from "react";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PaymentsIcon from "@mui/icons-material/Payments";
import RecyclingIcon from "@mui/icons-material/Recycling";

export default function HowItWork() {
  return (
    <section className="container py-5">
      <h2 className="text-center fw-bold mb-5" style={{color:"green"}}>How It Works</h2>

      <div className="row g-4">

        <div className="col-lg-3 col-md-6">
          <div className="work-card">
            <div className="icon">
              <CalendarMonthIcon fontSize="large" />
            </div>

            <div>
              <h5>Book a Pickup</h5>
              <p>Schedule a pickup at your doorstep</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="work-card">
            <div className="icon">
              <LocalShippingIcon fontSize="large" />
            </div>

            <div>
              <h5>We Collect</h5>
              <p>Our verified collector arrives</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="work-card">
            <div className="icon">
              <PaymentsIcon fontSize="large" />
            </div>

            <div>
              <h5>Get Paid</h5>
              <p>Receive payment instantly</p>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="work-card">
            <div className="icon">
              <RecyclingIcon fontSize="large" />
            </div>

            <div>
              <h5>We Recycle</h5>
              <p>Recycle and reuse responsibly</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}