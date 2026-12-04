import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Quantity = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [items, setItems] = useState(
    state?.selectedItems.map(item => ({
      ...item,
      quantity: 1,
    })) || []
  );

  const increase = (id) => {
    setItems(items.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  const decrease = (id) => {
    setItems(items.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!items.length) {
    return (
      <div className="container py-5 text-center">
        <h4>No items selected.</h4>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/")}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h2 className="mb-4 text-center">Quantity</h2>

      {items.map(item => (

        <div className="card mb-3 p-3" key={item.id}>

          <div className="row align-items-center">

            <div className="col-md-2 text-center">
              <img
                src={item.image}
                alt={item.name}
                width="80"
              />
            </div>

            <div className="col-md-4">
              <h5>{item.name}</h5>
              <p>₹{item.price}/{item.unit}</p>
            </div>

            <div className="col-md-3">

              <button
                className="btn btn-warning me-2"
                onClick={() => decrease(item.id)}
              >
                -
              </button>

              <span>{item.quantity} {item.unit}</span>

              <button
                className="btn btn-success ms-2"
                onClick={() => increase(item.id)}
              >
                +
              </button>

            </div>

            <div className="col-md-3 text-end">

              <h5>
                ₹{(item.price * item.quantity).toFixed(2)}
              </h5>

            </div>

          </div>

        </div>

      ))}

       {/* <div>
          <button onClick={()=> navigate("/categories")} className="btn btn-outline-success"><i class="bi bi-plus"></i>Add More items</button>
        </div> */}
 
{/* EstimatedTotal */}




     <div
  className="d-flex align-items-center justify-content-between p-3"
  style={{ borderRadius: "16px", backgroundColor: "#f7f7f5" }}
>
  {/* Left: icon + label */}
  <div className="d-flex align-items-center gap-3">
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        width: "48px",
        height: "48px",
        backgroundColor: "#1f5c3f",
        borderRadius: "12px",
      }}
    >
      <i className="bi bi-wallet2 text-white fs-4"></i>
    </div>
    <div>
      <div className="fw-bold">Estimated Total</div>
      <div className="text-muted small">Final price may vary after verification</div>
    </div>
  </div>

  {/* Middle: price */}
  <div className="text-center">
    <div className="fw-bold" style={{ color: "#1f5c3f", fontSize: "1.75rem" }}>
      ₹{total.toFixed(0)}
    </div>
    <div className="text-muted small">(Approx.)</div>
  </div>

  {/* Right: button + caption */}
  <div className="text-center">
    <button
      className="btn d-flex align-items-center gap-2 px-4 py-2"
      style={{ backgroundColor: "#1f5c3f", color: "#fff", borderRadius: "10px" }}
      onClick={() => navigate("/address", { state: { items, total } })}
    >
      Continue <i className="bi bi-arrow-right"></i>
    </button>
    <div className="text-muted small mt-1">Proceed to pickup details</div>
  </div>
</div>




    </div>
  );
};

export default Quantity;