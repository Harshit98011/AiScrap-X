
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BookingSummary = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [confirmed, setConfirmed] = useState(false);

  if (
    !state?.items?.length ||
    !state?.address ||
    !state?.pickupDate ||
    !state?.timeSlot
  ) {
    return (
      <div className="container py-5 text-center">
        <h4>Booking details not found.</h4>
        <p className="text-muted">
          Please complete your pickup details first.
        </p>
        <button
          className="btn btn-success"
          onClick={() => navigate("/categories")}
        >
          Start Booking
        </button>
      </div>
    );
  }

  const { items, address, pickupDate, timeSlot } = state;

  const total = items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const formattedDate = new Date(
    pickupDate + "T00:00:00"
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const handleConfirm = () => {
    // Frontend demo confirmation.
    // MongoDB integration will be added next.
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 text-center p-4 p-md-5">

              <div
                className="mx-auto mb-4 d-flex align-items-center justify-content-center"
                style={{
                  width: "85px",
                  height: "85px",
                  borderRadius: "50%",
                  background: "#E5F1E9"
                }}
              >
                <i
                  className="bi bi-check-circle-fill"
                  style={{ fontSize: "3.5rem", color: "#2D6A4F" }}
                ></i>
              </div>

              <h2 className="fw-bold">Booking Confirmed!</h2>

              <p className="text-muted mt-2">
                Your KabadiWala pickup request has been confirmed
                in this demo.
              </p>

              <div
                className="p-3 rounded-3 my-3"
                style={{ background: "#F7F9F4" }}
              >
                <h6 className="fw-bold">Pickup Schedule</h6>
                <p className="mb-1">{formattedDate}</p>
                <p className="mb-0">{timeSlot}</p>
              </div>

              <h4 style={{ color: "#2D6A4F" }}>
                ₹{total.toFixed(2)}
              </h4>

              <button
                className="btn text-white mt-3 py-3"
                style={{ background: "#2D6A4F" }}
                onClick={() => navigate("/")}
              >
                Back to Home
              </button>

            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-9">

          {/* Heading */}
          <div className="mb-4">
            <span className="badge bg-success mb-2">
              Step 5 of 5
            </span>

            <h2 className="fw-bold">
              Booking <span style={{ color: "#2D6A4F" }}>
                Summary
              </span>
            </h2>

            <p className="text-muted">
              Review your details before confirming pickup.
            </p>
          </div>

          {/* Scrap Items */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">

              <div className="d-flex justify-content-between mb-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-recycle text-success me-2"></i>
                  Selected Scrap Items
                </h5>

                <button
                  className="btn btn-sm btn-outline-success"
                  onClick={() => navigate("/quantity", {
                    state: { selectedItems: items }
                  })}
                >
                  Edit
                </button>
              </div>

              {items.map(item => (
                <div
                  className="row align-items-center py-3 border-bottom"
                  key={item.id}
                >
                  <div className="col-3 col-md-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{
                        width: "70px",
                        height: "65px",
                        objectFit: "contain"
                      }}
                    />
                  </div>

                  <div className="col-5 col-md-6">
                    <h6 className="fw-bold mb-1">
                      {item.name}
                    </h6>
                    <small className="text-muted">
                      ₹{item.price}/{item.unit}
                    </small>
                    <div className="small text-muted">
                      Quantity: {item.quantity} {item.unit}
                    </div>
                  </div>

                  <div className="col-4 text-end">
                    <h6 className="fw-bold mb-0">
                      ₹{(
                        Number(item.price) *
                        Number(item.quantity)
                      ).toFixed(2)}
                    </h6>
                  </div>
                </div>
              ))}

              <div className="d-flex justify-content-between align-items-center pt-3">
                <span className="fw-bold">Estimated Total</span>
                <h4
                  className="fw-bold mb-0"
                  style={{ color: "#2D6A4F" }}
                >
                  ₹{total.toFixed(2)}
                </h4>
              </div>

              <small className="text-muted">
                Final amount may vary after scrap verification.
              </small>

            </div>
          </div>

          {/* Pickup Address */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">

              <div className="d-flex justify-content-between mb-3">
                <h5 className="fw-bold">
                  <i className="bi bi-geo-alt-fill text-success me-2"></i>
                  Pickup Address
                </h5>

                <button
                  className="btn btn-sm btn-outline-success"
                  onClick={() => navigate("/address", {
                    state: { items, total, address }
                  })}
                >
                  Edit
                </button>
              </div>

              <h6 className="fw-bold">{address.fullName}</h6>
              <p className="text-muted mb-1">
                {address.phone}
              </p>
              <p className="text-muted mb-0">
                {address.house}, {address.street},
                {address.city}, {address.state} -
                {address.pincode}
              </p>

              {address.landmark && (
                <p className="text-muted mb-0">
                  Landmark: {address.landmark}
                </p>
              )}

            </div>
          </div>

          {/* Schedule */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">

              <div className="d-flex justify-content-between mb-3">
                <h5 className="fw-bold">
                  <i className="bi bi-calendar-check text-success me-2"></i>
                  Pickup Schedule
                </h5>

                <button
                  className="btn btn-sm btn-outline-success"
                  onClick={() => navigate("/schedule-pickup", {
                    state: { items, total, address }
                  })}
                >
                  Edit
                </button>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3 mb-md-0">
                  <small className="text-muted">Pickup Date</small>
                  <h6 className="fw-bold mt-1">
                    <i className="bi bi-calendar-event me-2 text-success"></i>
                    {formattedDate}
                  </h6>
                </div>

                <div className="col-md-6">
                  <small className="text-muted">Time Slot</small>
                  <h6 className="fw-bold mt-1">
                    <i className="bi bi-clock me-2 text-success"></i>
                    {timeSlot}
                  </h6>
                </div>
              </div>

            </div>
          </div>

          {/* Final Confirmation */}
          <div
            className="p-4 rounded-4"
            style={{ background: "#F7F9F4" }}
          >
            <div className="d-flex justify-content-between mb-3">
              <span className="fw-semibold">Estimated Pickup Value</span>
              <h4 className="fw-bold" style={{ color: "#2D6A4F" }}>
                ₹{total.toFixed(2)}
              </h4>
            </div>

            <p className="text-muted small">
              By confirming, you submit your scrap pickup request.
              The final value will be determined after verification.
            </p>

            <button
              className="btn text-white w-100 py-3 fw-semibold"
              style={{ background: "#2D6A4F" }}
              onClick={handleConfirm}
            >
              <i className="bi bi-check-circle me-2"></i>
              Confirm Booking
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
