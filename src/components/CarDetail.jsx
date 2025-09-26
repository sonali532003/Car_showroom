import React from "react";
import { useParams, Link } from "react-router-dom";

function CarDetail() {
  const { id } = useParams();

  // Sample car data (future me API ya DB se fetch kar sakte ho)
  const cars = [
    {
      id: "1",
      name: "Tesla Model S",
      price: "$80,000",
      description: "An all-electric luxury sedan with autopilot and long range.",
      image: "/images/tesla.jpg"
    },
    {
      id: "2",
      name: "BMW M3",
      price: "$70,000",
      description: "A high-performance sports sedan with turbocharged engine.",
      image: "/images/bmw.jpg"
    },
    {
      id: "3",
      name: "Audi A6",
      price: "$65,000",
      description: "Luxury executive sedan with modern design and features.",
      image: "/images/audi.jpg"
    }
  ];

  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="text-center my-5">
        <h2>Car not found 🚫</h2>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="row align-items-center">
        
        {/* Car Image */}
        <div className="col-md-6 mb-4">
          <img
            src={car.image}
            alt={car.name}
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Car Info */}
        <div className="col-md-6">
          <h2>{car.name}</h2>
          <h4 className="text-success">{car.price}</h4>
          <p>{car.description}</p>
          <button className="btn btn-primary me-2">Buy Now</button>
          <Link to="/" className="btn btn-outline-secondary">
            Back to Cars
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CarDetail;
