import React from "react";

function Carousel() {
  return (
    <div id="carCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="/images/slide1.jpg" className="d-block w-100" alt="Car 1" />
        </div>
        <div className="carousel-item">
          <img src="/images/slide2.jpg" className="d-block w-100" alt="Car 2" />
        </div>
        <div className="carousel-item">
          <img src="/images/slide3.jpg" className="d-block w-100" alt="Car 3" />
        </div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#carCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default Carousel;
