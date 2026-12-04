
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SchedulePickup = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [pickupDate, setPickupDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  const timeSlots = [
    "08 AM - 10 AM",
    "10 AM - 12 PM",
    "12 PM - 02 PM",
    "02 PM - 04 PM",
    "04 PM - 06 PM",
    "06 PM - 08 PM"
  ];

  if (!state?.address || !state?.items?.length) {
    return (
      <div className="container py-5 text-center">
        <h4>Pickup details not found.</h4>
        <button
          className="btn btn-success mt-3"
          onClick={() => navigate("/address")}
        >
          Enter Address
        </button>
      </div>
    );
  }

  const handleContinue = () => {
    if (!pickupDate || !timeSlot) {
      alert("Please select date and time slot.");
      return;
    }

    navigate("/booking-summary", {
      state: {
        items: state.items,
        total: state.total,
        address: state.address,
        pickupDate,
        timeSlot
      }
    });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <span className="badge bg-success mb-3">
            Step 4 of 5
          </span>

          <h2 className="fw-bold">Schedule Your Pickup</h2>
          <p className="text-muted">
            Select a convenient date and time.
          </p>

          {/* Address Details */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">

              <div className="d-flex justify-content-between">
                <h5 className="fw-bold">
                  <i className="bi bi-geo-alt-fill text-success me-2"></i>
                  Pickup Location
                </h5>

                <button
                  className="btn btn-sm btn-outline-success"
                  onClick={() => navigate("/address", {
                    state: {
                      items: state.items,
                      total: state.total,
                      address: state.address
                    }
                  })}
                >
                  Edit
                </button>
              </div>

              <p className="fw-semibold mb-1">
                {state.address.fullName} | {state.address.phone}
              </p>

              <p className="text-muted mb-0">
                {state.address.house}, {state.address.street},
                {state.address.city}, {state.address.state} -
                {state.address.pincode}
              </p>

              {state.address.landmark && (
                <p className="text-muted mb-0">
                  Landmark: {state.address.landmark}
                </p>
              )}
            </div>
          </div>

          {/* Date Selection */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">

              <h5 className="fw-bold mb-3">
                <i className="bi bi-calendar-event text-success me-2"></i>
                Select Pickup Date
              </h5>

              <input
                type="date"
                className="form-control form-control-lg"
                min={minDate}
                value={pickupDate}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  setTimeSlot("");
                }}
              />

              <h5 className="fw-bold mt-4 mb-3">
                <i className="bi bi-clock text-success me-2"></i>
                Available Time Slots
              </h5>

              <div className="row g-3">
                {timeSlots.map(slot => (
                  <div className="col-md-6" key={slot}>
                    <button
                      type="button"
                      disabled={!pickupDate}
                      onClick={() => setTimeSlot(slot)}
                      className="btn w-100 py-3"
                      style={{
                        borderRadius: "12px",
                        border: timeSlot === slot
                          ? "2px solid #2D6A4F"
                          : "1px solid #ddd",
                        background: timeSlot === slot
                          ? "#E8F2EC"
                          : "#fff",
                        color: "#2D6A4F"
                      }}
                    >
                      <i className="bi bi-clock me-2"></i>
                      {slot}

                      {timeSlot === slot && (
                        <i className="bi bi-check-circle-fill ms-2"></i>
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {pickupDate && timeSlot && (
                <div className="alert alert-success mt-4">
                  <strong>Selected Pickup:</strong>
                  <p className="mb-1">{pickupDate}</p>
                  <p className="mb-0">{timeSlot}</p>
                </div>
              )}

              <button
                className="btn text-white w-100 py-3 mt-4"
                style={{ background: "#2D6A4F" }}
                onClick={handleContinue}
                disabled={!pickupDate || !timeSlot}
              >
                Continue to Booking Summary
                <i className="bi bi-arrow-right ms-2"></i>
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SchedulePickup;
