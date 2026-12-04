import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import scrapData from "../Data/scrapData";
import "../App.css";

export default function Cards() {
  const [selectedItems, setSelectedItems] = useState([]);
  const navigate = useNavigate();

  // Add Scrap
  const handleAdd = (item) => {
    const exists = selectedItems.find((i) => i.id === item.id);

    if (!exists) {
      setSelectedItems([...selectedItems, item]);
    } else {
      alert("Item already selected");
    }
  };

  // Continue Button
  const handleContinue = () => {

  if (selectedItems.length === 0) {
    alert("Please select at least one scrap.");
    return;
  }

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first.");
    navigate("/login");
    return;
  }

  navigate("/quantity", {
    state: {
      selectedItems,
    },
  });

};

  return (
    <div className="container mt-5">

      <div className="row g-4">

        {scrapData.map((item) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={item.id}>
            <div className="card shadow-sm p-3 text-center">

              <img
                src={item.image}
                alt={item.name}
                style={{
                  height: "180px",
                  width: "100%",
                  objectFit: "contain",
                }}
              />

              <h5 className="mt-3">{item.name}</h5>

              <p>₹{item.price}/{item.unit}</p>

              <button
                className="btn btn-outline-success"
                onClick={() => handleAdd(item)}
              >
               <i class="bi bi-plus"></i> Add
              </button>

            </div>
          </div>
        ))}

      </div>

      <div className="mt-5 p-3 border rounded shadow">

        <h4>Selected Items ({selectedItems.length})</h4>

        {selectedItems.length === 0 ? (
          <p>No item selected.</p>
        ) : (
          selectedItems.map((item) => (
            <p key={item.id}>✅ {item.name}</p>
          ))
        )}

        <button
          className="btn btn-success"
          onClick={handleContinue}
          disabled={selectedItems.length === 0}
        >
          Continue
        </button>

      </div>

    </div>
  );
}