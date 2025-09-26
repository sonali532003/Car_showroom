import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Contact() {
  const location = useLocation();
  const initialCar = location.state?.car || "";

  // Form state
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    contact_number: "",
    address: "",
    car_selected: initialCar,
    payment_method: "", // updated field
  });

  const [responseMessage, setResponseMessage] = useState("");

  // Update car_selected if location changes
  useEffect(() => {
    setFormData((prev) => ({ ...prev, car_selected: initialCar }));
  }, [initialCar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));

    try {
      const response = await fetch(
        "http://localhost/car_showroom_backend/submit_order.php",
        {
          method: "POST",
          body: data,
        }
      );
      const result = await response.text();
      setResponseMessage(result);

      // Reset form (keep car selected)
      setFormData((prev) => ({
        ...prev,
        full_name: "",
        email: "",
        contact_number: "",
        address: "",
        payment_method: "",
      }));
    } catch (error) {
      setResponseMessage("Error submitting form.");
      console.error(error);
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
                placeholder="Enter your full name"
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
                placeholder="Enter your email"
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
                placeholder="Enter your phone number"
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
                placeholder="Enter your address"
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
                onChange={handleChange} // still editable
                placeholder="Enter or edit car name"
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
