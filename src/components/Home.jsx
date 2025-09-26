import React from "react";
import { useNavigate } from "react-router-dom";

function Home({ handleAddToCart, cart = [] }) {
  const navigate = useNavigate();

  const cars = [
    {
      name: "Ferrari",
      img: "/images/images.jpeg",
      price: "₹3.5 Crore",
      description:
        "Ferrari is an Italian luxury sports car manufacturer, renowned for its unmatched speed, performance, and iconic design.",
      features: [
        "World-class V8 and V12 engines delivering breathtaking acceleration.",
        "Sleek aerodynamic design built for performance and elegance.",
        "Advanced racing technology inspired by Formula 1.",
        "Luxurious interiors crafted with precision and premium materials.",
      ],
    },
    {
      name: "Thar",
      img: "/images/Untitled.jpeg",
      price: "₹15 Lakh",
      description:
        "Mahindra Thar is India’s most loved off-road SUV, built with rugged design and unmatched capability.",
      features: [
        "Robust 4x4 drivetrain for any road, any weather.",
        "Powerful petrol & diesel engines with high torque.",
        "Modern design with LED DRLs, convertible top, and alloy wheels.",
        "Comfortable and tech-loaded cabin with touchscreen infotainment, Apple CarPlay, and Android Auto.",
      ],
    },
    {
      name: "Audi",
      img: "/images/images1.jpeg",
      price: "₹80 Lakh",
      description:
        "Audi is a German luxury car brand known for its sophisticated design, advanced technology, and powerful performance.",
      features: [
        "Signature LED Matrix headlights and sleek aerodynamic design.",
        "High-performance TFSI & TDI engines with smooth handling.",
        "Luxurious interior with premium leather seats, ambient lighting, and virtual cockpit.",
        "Advanced features like quattro all-wheel drive, MMI infotainment system, and driver-assist technologies.",
      ],
    },
  ];

  // Redirect to Contact page with car info
  const handleBuyNow = (car) => {
    handleAddToCart(car); // Optional: add to cart
    navigate("/contact", { state: { car: car.name } }); // Pass selected car
  };

  const handleAddToCartClick = (car) => {
    handleAddToCart(car);
  };

  return (
    <div className="container my-5">
      {/* ===== Carousel ===== */}
      <div id="carCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {["carimg1.jpg", "carimg2.jpg", "carimg3.jpg"].map((img, i) => (
            <div key={i} className={`carousel-item ${i === 0 ? "active" : ""}`}>
              <img
                src={`/images/${img}`}
                className="d-block w-100 rounded"
                alt="Car"
                style={{ height: "450px", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* ===== Car Sections ===== */}
      {cars.map((car, index) => (
        <div className="row align-items-center my-5" key={car.name}>
          <div className={`col-md-6 ${index % 2 !== 0 ? "order-md-2" : ""}`}>
            <img
              src={car.img}
              alt={car.name}
              className="img-fluid rounded shadow"
              style={{ height: "300px", objectFit: "cover" }}
            />
            <div className="mt-2">
              <span className="badge bg-warning text-dark fs-5">
                Price: {car.price}
              </span>
            </div>
          </div>
          <div className={`col-md-6 ${index % 2 !== 0 ? "order-md-1" : ""}`}>
            <h2>{car.name}</h2>
            <p>{car.description}</p>
            <ul>
              {car.features.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>

            {/* Buy / Add to Cart */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-success"
                onClick={() => handleBuyNow(car)}
              >
                Buy Now
              </button>
              <button
                className={`btn ${
                  cart.find(c => c.name === car.name) ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => handleAddToCartClick(car)}
                disabled={cart.find(c => c.name === car.name)}
              >
                {cart.find(c => c.name === car.name) ? "In Cart" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
