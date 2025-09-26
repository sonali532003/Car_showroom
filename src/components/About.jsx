import React from "react";

function About() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4"><b>About Us</b></h1>
      <div className="row align-items-center">
        
        {/* Left Side - Image */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="/images/carimg4.jpg"
            alt="Car Showroom"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Right Side - Text */}
        <div className="col-md-6">
          <h3>Welcome to Our Car Showroom</h3>
          <p>
            We are one of the leading car dealerships providing a wide range of 
            <strong> luxury, sports, and family cars</strong>. Our goal is to deliver 
            the best car buying experience with transparency and trust.
          </p>
          <p>
            From brand-new models to certified pre-owned cars, we have something 
            for everyone. Our dedicated team ensures that every customer gets 
            personalized service and expert guidance.
          </p>
          <ul className="list-unstyled">
            <li>✔️ Wide Range of Cars</li>
            <li>✔️ Easy Financing Options</li>
            <li>✔️ Professional Car Maintenance</li>
            <li>✔️ Customer Satisfaction Guaranteed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
