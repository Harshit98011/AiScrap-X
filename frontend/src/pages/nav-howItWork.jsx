
import React from "react";

const steps = [
  {
    number: "01",
    icon: "bi-recycle",
    title: "Select Your Scrap",
    description:
      "Choose scrap categories like paper, plastic, metal and cardboard that you want to sell."
  },
  {
    number: "02",
    icon: "bi-speedometer2",
    title: "Enter Quantity",
    description:
      "Enter the estimated quantity of your scrap and check its approximate selling value."
  },
  {
    number: "03",
    icon: "bi-calendar-check",
    title: "Schedule Pickup",
    description:
      "Enter your pickup address, select a convenient date and time slot, and confirm your booking."
  },
  {
    number: "04",
    icon: "bi-currency-rupee",
    title: "Get Paid & Recycle",
    description:
      "Our collector verifies and weighs your scrap at your doorstep. Receive payment based on the final value."
  }
];

const HowItWorks = () => {
  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#F7F9F4" }}
    >
      <div className="container">

        {/* Section Heading */}
        <div className="text-center mb-5">
          <span
            className="badge rounded-pill px-3 py-2 mb-3"
            style={{
              backgroundColor: "#E5F1E9",
              color: "#2D6A4F"
            }}
          >
            Simple Process
          </span>

          <h2 className="fw-bold display-6">
            How It <span style={{ color: "#2D6A4F" }}>
              Works
            </span>
          </h2>

          <p className="text-muted mx-auto"
             style={{ maxWidth: "550px" }}>
            Sell your scrap from home in just four easy steps.
            We make recycling simple, convenient and rewarding.
          </p>
        </div>

        {/* Steps */}
        <div className="row g-4">
          {steps.map((step) => (
            <div className="col-12 col-sm-6 col-lg-3"
                 key={step.number}>

              <div
                className="card border-0 shadow-sm h-100 text-center p-4"
                style={{
                  borderRadius: "18px",
                  transition: "0.3s"
                }}
              >

                {/* Icon */}
                <div
                  className="mx-auto mb-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: "75px",
                    height: "75px",
                    borderRadius: "18px",
                    backgroundColor: "#E5F1E9"
                  }}
                >
                  <i
                    className={`bi ${step.icon}`}
                    style={{
                      fontSize: "2rem",
                      color: "#2D6A4F"
                    }}
                  ></i>
                </div>

                {/* Number */}
                <span
                  className="fw-bold mb-2"
                  style={{
                    color: "#E9A010",
                    fontSize: "14px"
                  }}
                >
                  STEP {step.number}
                </span>

                <h5 className="fw-bold mb-3">
                  {step.title}
                </h5>

                <p className="text-muted mb-0 small"
                   style={{ lineHeight: "1.8" }}>
                  {step.description}
                </p>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-5">
          <h5 className="fw-semibold">
            Ready to turn your scrap into cash?
          </h5>

          <p className="text-muted">
            Start recycling today and make a difference.
          </p>

          <a
            href="/categories"
            className="btn px-4 py-3 text-white fw-semibold"
            style={{
              backgroundColor: "#2D6A4F",
              borderRadius: "10px"
            }}
          >
            Start Selling Scrap
            <i className="bi bi-arrow-right ms-2"></i>
          </a>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
