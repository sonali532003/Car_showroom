import React from "react";

function Services() {
  return (
    <div className="container text-center my-5">
      <h1 className="mb-4"><b>Our Services</b></h1>
      <div className="row">

        {/* Car Sales */}
        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <img
              src="/images/carimg5.jpg"
              className="card-img-top"
              alt="Car Sales"
              style={{ height: "230px", objectFit: "cover" }}
            />
            <div className="card-body text-start">
              <h5 className="card-title"><b>Car Sales</b></h5>
              <ul>
                <li>Brand new cars with latest models</li>
                <li>Pre-owned cars at affordable prices</li>
                <li>Full warranty included</li>
                <li>Easy financing options</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Car Repair */}
        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <img
              src="/images/carimg6.jpg"
              className="card-img-top"
              alt="Car Repair"
              style={{ height: "230px", objectFit: "cover" }}
            />
            <div className="card-body text-start">
              <h5 className="card-title"><b>Car Repair</b></h5>
              <ul>
                <li>Expert mechanics for all car brands</li>
                <li>Genuine spare parts used</li>
                <li>Routine maintenance and full repairs</li>
                <li>Quick and reliable service</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Car Insurance */}
        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <img
              src="/images/carimg7.jpg"
              className="card-img-top"
              alt="Car Insurance"
              style={{ height: "230px", objectFit: "cover" }}
            />
            <div className="card-body text-start">
              <h5 className="card-title"><b>Car Insurance</b></h5>
              <ul>
                <li>Affordable insurance policies</li>
                <li>Coverage for damages and theft</li>
                <li>Flexible premium options</li>
                <li>Quick claim settlement</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Services;
