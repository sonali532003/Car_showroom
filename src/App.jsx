import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import Cart from "./components/Cart.jsx";
import CarDetail from "./components/CarDetail.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (car) => {
    if (!cart.find(c => c.name === car.name)) {
      setCart([...cart, car]);
    }
  };

  const handleRemoveFromCart = (carName) => {
    const newCart = cart.filter(c => c.name !== carName);
    setCart(newCart);
  };

  return (
    <Router>
      <Header cart={cart} />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Home handleAddToCart={handleAddToCart} cart={cart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart cart={cart} handleRemove={handleRemoveFromCart} />} />
          <Route path="/cars/:id" element={<CarDetail />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
