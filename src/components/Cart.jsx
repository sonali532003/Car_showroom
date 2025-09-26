import React from "react";

function Cart({ cart, handleRemove }) {
  return (
    <div className="container my-5">
      <h2>Your Cart</h2>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      <div className="row">
        {cart.map((car) => (
          <div className="col-md-4 mb-4" key={car.name}>
            <div className="card h-100">
              <img
                src={car.img}
                alt={car.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{car.name}</h5>
                <span className="badge bg-warning text-dark mb-2">{car.price}</span>
                <p className="card-text">{car.description}</p>
                <button
                  className="btn btn-danger"
                  onClick={() => handleRemove(car.name)}
                >
                  Remove from Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cart;
