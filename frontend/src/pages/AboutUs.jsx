
import React from "react";

const AboutUs = () => {
  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#F7F9F4" }}
    >
      <div className="container py-lg-4">

        <div className="row align-items-center g-5">

          {/* Left Image */}
          <div className="col-lg-6">
            <div className="position-relative">

              <img
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900"
                alt="Recycling and waste management"
                className="img-fluid w-100 shadow"
                style={{
                  height: "420px",
                  objectFit: "cover",
                  borderRadius: "20px"
                }}
              />

              <div
                className="position-absolute bottom-0 end-0 m-3 p-3 shadow"
                style={{
                  backgroundColor: "#2D6A4F",
                  color: "white",
                  borderRadius: "14px"
                }}
              >
                <h4 className="fw-bold mb-0">
                  Recycle Today
                </h4>
                <small>Better Tomorrow 🌱</small>
              </div>

            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-6">

            <span
              className="badge rounded-pill px-3 py-2 mb-3"
              style={{
                backgroundColor: "#E5F1E9",
                color: "#2D6A4F"
              }}
            >
              About Us
            </span>

            <h2 className="fw-bold display-6 mb-3">
              Making Waste Valuable with{" "}
              <span style={{ color: "#2D6A4F" }}>
                KabadiWala
              </span>
            </h2>

            <p className="text-muted"
               style={{ lineHeight: "1.8" }}>
              KabadiWala is a smart scrap collection platform
              designed to make recycling simple and convenient.
              We connect households, shops and businesses with
              verified scrap collectors for doorstep pickup.
            </p>

            <p className="text-muted"
               style={{ lineHeight: "1.8" }}>
              Through easy online booking, transparent scrap
              rates and scheduled pickups, we help people turn
              their unused scrap into value while contributing
              towards a cleaner environment.
            </p>

            {/* Mission */}
            <div className="d-flex gap-3 mb-4">
              <div
                className="d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "50px",
                  height: "50px",
                  backgroundColor: "#E5F1E9",
                  borderRadius: "12px"
                }}
              >
                <i
                  className="bi bi-bullseye fs-3"
                  style={{ color: "#2D6A4F" }}
                ></i>
              </div>

              <div>
                <h5 className="fw-bold">Our Mission</h5>
                <p className="text-muted mb-0">
                  To make scrap recycling accessible,
                  rewarding and convenient for everyone.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="d-flex gap-3 mb-4">
              <div
                className="d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "50px",
                  height: "50px",
                  backgroundColor: "#FFF2D6",
                  borderRadius: "12px"
                }}
              >
                <i
                  className="bi bi-tree fs-3"
                  style={{ color: "#E9A010" }}
                ></i>
              </div>

              <div>
                <h5 className="fw-bold">Our Vision</h5>
                <p className="text-muted mb-0">
                  A cleaner and greener future where recyclable
                  waste is reused instead of wasted.
                </p>
              </div>
            </div>

            <a
              href="/categories"
              className="btn text-white px-4 py-3 fw-semibold"
              style={{
                backgroundColor: "#2D6A4F",
                borderRadius: "10px"
              }}
            >
              Explore Our Services
              <i className="bi bi-arrow-right ms-2"></i>
            </a>

          </div>
        </div>

        {/* Values */}
        <div className="row g-4 mt-5">

          {[
            {
              icon: "bi-house-check",
              title: "Doorstep Pickup",
              text: "Convenient scrap collection at your location."
            },
            {
              icon: "bi-cash-coin",
              title: "Transparent Rates",
              text: "Know the estimated value of your scrap."
            },
            {
              icon: "bi-recycle",
              title: "Eco-Friendly",
              text: "Encouraging responsible recycling practices."
            }
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-sm rounded-4 h-100 p-4 text-center">
                <i
                  className={`bi ${item.icon} fs-1 mb-3`}
                  style={{ color: "#2D6A4F" }}
                ></i>

                <h5 className="fw-bold">{item.title}</h5>

                <p className="text-muted mb-0">
                  {item.text}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default AboutUs;
