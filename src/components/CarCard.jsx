import React from 'react';
import { Link } from 'react-router-dom';

const CarCard = ({ car }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img src={car.img} className="card-img-top" alt={car.name} style={{height:180, objectFit:'cover'}} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{car.name}</h5>
          <p className="text-muted mb-1">{car.brand} • {car.year}</p>
          <p className="fw-bold mb-3">{car.priceDisplay}</p>
          <div className="mt-auto">
            <Link to={`/cars/${car.id}`} className="btn btn-primary btn-sm me-2">View Details</Link>
            <button className="btn btn-outline-secondary btn-sm">Enquire</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
