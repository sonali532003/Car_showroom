// src/Contact.jsx
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set, serverTimestamp } from "firebase/database";

// 🔹 Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBI3Ev9YLphigZkJi_SycZpMTBYoXCo0M8",
  authDomain: "carshowroom-15448.firebaseapp.com",
  projectId: "carshowroom-15448",
  storageBucket: "carshowroom-15448.firebasestorage.app",
  messagingSenderId: "1054815875017",
  appId: "1:1054815875017:web:8618ea030aec5eb6c8c218",
  measurementId: "G-494QL6VVP7",
  databaseURL: "https://carshowroom-15448-default-rtdb.firebaseio.com", // ✅ RTDB URL
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function Contact() {
  const location = useLocation();
  const initialCar = location.state?.car || "";

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    contact_number: "",
    address: "",
    car_selected: initialCar,
    payment_method: "",
  });

  const [responseMessage, setResponseMessage] = useState("");

  useEffect(() => {
    setFormData((prev) => ({ ...prev, car_selected: initialCar }));
  }, [initialCar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Realtime Database save
      const ordersRef = ref(db, "orders"); // orders node banega
      const newOrderRef = push(ordersRef); // unique id create karega
      await set(newOrderRef, {
        ...formData,
        created_at: serverTimestamp(),
      });

      setResponseMessage("Order submitted successfully!");
      setFormData((prev) => ({
        ...prev,
        full_name: "",
        email: "",
        contact_number: "",
        address: "",
        payment_method: "",
      }));
    } catch (error) {
      console.error("Error submitting order: ", error);
      setResponseMessage("Error submitting form.");
    }
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">
        <b>Contact / Order Form</b>
      </h1>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-light">
            {/* Full Name */}
            <div className="mb-3">
              <label htmlFor="full_name" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                className="form-control"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Contact Number */}
            <div className="mb-3">
              <label htmlFor="contact_number" className="form-label">
                Contact Number
              </label>
              <input
                type="tel"
                id="contact_number"
                name="contact_number"
                className="form-control"
                value={formData.contact_number}
                onChange={handleChange}
              />
            </div>

            {/* Address */}
            <div className="mb-3">
              <label htmlFor="address" className="form-label">
                Address
              </label>
              <textarea
                id="address"
                name="address"
                rows="2"
                className="form-control"
                value={formData.address}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Car Selected */}
            <div className="mb-3">
              <label htmlFor="car_selected" className="form-label">
                Car Selected
              </label>
              <input
                type="text"
                id="car_selected"
                name="car_selected"
                className="form-control"
                value={formData.car_selected}
                onChange={handleChange}
              />
            </div>

            {/* Payment Method */}
            <div className="mb-3">
              <label className="form-label">Payment Method</label>
              <div>
                <div className="form-check">
                  <input
                    type="radio"
                    id="cash"
                    name="payment_method"
                    value="Cash"
                    checked={formData.payment_method === "Cash"}
                    onChange={handleChange}
                    className="form-check-input"
                  />
                  <label htmlFor="cash" className="form-check-label">
                    Cash
                  </label>
                </div>
                <div className="form-check">
                  <input
                    type="radio"
                    id="online"
                    name="payment_method"
                    value="Online"
                    checked={formData.payment_method === "Online"}
                    onChange={handleChange}
                    className="form-check-input"
                  />
                  <label htmlFor="online" className="form-check-label">
                    Online
                  </label>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-success w-100">
              Submit Order
            </button>

            {responseMessage && (
              <p className="mt-3 text-center">{responseMessage}</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
