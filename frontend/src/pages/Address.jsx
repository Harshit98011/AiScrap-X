
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Address = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    landmark: ""
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!state?.items?.length) {
      alert("Please select scrap items first.");
      navigate("/categories");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(address.phone)) {
      alert("Enter a valid Indian mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      alert("Enter a valid 6-digit pincode.");
      return;
    }

    navigate("/schedule-pickup", {
      state: {
        items: state.items,
        total: state.total,
        address
      }
    });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <span className="badge bg-success mb-3">
            Step 3 of 5
          </span>

          <h2 className="fw-bold">Pickup Address</h2>
          <p className="text-muted">
            Enter your location for scrap pickup.
          </p>

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  {[
                    ["fullName", "Full Name", "Enter your name"],
                    ["phone", "Mobile Number", "10-digit mobile number"],
                    ["house", "House / Flat Number", "Enter house number"],
                    ["street", "Street / Locality", "Enter your locality"],
                    ["city", "City", "Enter city"],
                    ["state", "State", "Enter state"],
                    ["pincode", "Pincode", "6-digit pincode"],
                    ["landmark", "Landmark (Optional)", "Nearby landmark"]
                  ].map(([name, label, placeholder]) => (
                    <div className="col-md-6" key={name}>
                      <label className="form-label fw-semibold">
                        {label}
                        {name !== "landmark" && " *"}
                      </label>

                      <input
                        type={
                          name === "phone" || name === "pincode"
                            ? "tel"
                            : "text"
                        }
                        name={name}
                        value={address[name]}
                        onChange={(e) => {
                          if (name === "phone" || name === "pincode") {
                            const value = e.target.value.replace(/\D/g, "");
                            setAddress(prev => ({
                              ...prev,
                              [name]: value.slice(0, name === "phone" ? 10 : 6)
                            }));
                          } else {
                            handleChange(e);
                          }
                        }}
                        className="form-control"
                        placeholder={placeholder}
                        required={name !== "landmark"}
                        maxLength={
                          name === "phone" ? 10 :
                          name === "pincode" ? 6 : undefined
                        }
                      />
                    </div>
                  ))}

                </div>

                <div className="mt-4 p-3 rounded-3"
                     style={{ background: "#F7F9F4" }}>
                  <i className="bi bi-shield-check me-2 text-success"></i>
                  Your address will be used for pickup purposes.
                </div>

                <button
                  type="submit"
                  className="btn text-white w-100 mt-4 py-3"
                  style={{ background: "#2D6A4F" }}
                >
                  Continue to Schedule
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Address;
