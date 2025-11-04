import React, { useState } from "react";
import "../styles/dashboard.css"; // Reuse existing styles

const BuyAnimal = ({ onSwitch }) => {
  const [formData, setFormData] = useState({
    buyerName: "",
    contact: "",
    animalId: "",
    animalType: "",
    quantity: "",
    date: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Animal purchase request submitted successfully!");
    console.log("Form Data:", formData);
    setFormData({
      buyerName: "",
      contact: "",
      animalId: "",
      animalType: "",
      quantity: "",
      date: "",
      notes: "",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    onSwitch("login");
  };

  return (
    <div
      className="page-container"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1608032335661-7e855f15c963?auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      {/* ✅ Navbar */}
      <nav className="navbar">
        <div className="nav-logo">FarmFusion</div>
        <ul className="nav-links">
          <li onClick={() => onSwitch("dashboard")}>Dashboard</li>
          <li onClick={() => onSwitch("cattle")}>Cattle</li>
          <li onClick={() => onSwitch("myanimals")}>My Animals</li>
          <li onClick={() => onSwitch("animalprogress")}>Animal Progress</li>
          <li onClick={() => onSwitch("breedingrecords")}>Breeding</li>
          <li onClick={() => onSwitch("feedrecords")}>Feed Records</li>
          <li onClick={() => onSwitch("buyanimal")}>Buy Animal</li>
          <li onClick={() => onSwitch("myinstallments")}>My Installments</li>
          <li onClick={() => onSwitch("vouchers")}>Vouchers</li>
          <li className="logout" onClick={handleLogout}>Logout</li>
        </ul>
      </nav>

      {/* ✅ Form */}
      <div
        className="form-card"
        style={{
          background: "white",
          width: "400px",
          margin: "80px auto",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Buy Animal Request Form
        </h2>
        <form onSubmit={handleSubmit}>
          <label>Buyer Name</label>
          <input
            type="text"
            name="buyerName"
            value={formData.buyerName}
            onChange={handleChange}
            required
          />

          <label>Contact</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            required
          />

          <label>Animal ID</label>
          <input
            type="text"
            name="animalId"
            value={formData.animalId}
            onChange={handleChange}
          />

          <label>Animal Type</label>
          <input
            type="text"
            name="animalType"
            value={formData.animalType}
            onChange={handleChange}
          />

          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
          />

          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />

          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
          />

          <button
            type="submit"
            style={{
              marginTop: "15px",
              width: "100%",
              backgroundColor: "#1D8348",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default BuyAnimal;
