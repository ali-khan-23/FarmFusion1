import React from "react";
import "../styles/dashboard.css";

const AnimalDetail = ({ animal, onSwitch }) => {
  if (!animal)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        ⚠ No animal selected
      </p>
    );

  return (
    <div
      className="page-container"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
    >
      {/* 🟢 Navbar */}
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
          <li
            className="logout"
            onClick={() => {
              localStorage.removeItem("token");
              alert("👋 Logged out successfully!");
              onSwitch("login");
            }}
          >
            Logout
          </li>
        </ul>
      </nav>

      {/* 🐄 Animal Card */}
      <div
        className="animal-card"
        style={{
          background: "rgba(255,255,255,0.9)",
          borderRadius: "12px",
          padding: "30px",
          width: "400px",
          margin: "80px auto",
          boxShadow: "0 4px 25px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <img
          src={
            animal.image ||
            "https://images.unsplash.com/photo-1508830524289-0adcbe822b40"
          }
          alt={animal.name}
          style={{
            width: "100%",
            borderRadius: "10px",
            marginBottom: "20px",
            height: "250px",
            objectFit: "cover",
          }}
        />
        <h2>{animal.name}</h2>
        <p>
          <strong>Type:</strong> {animal.type}
        </p>
        <p>
          <strong>Gender:</strong> {animal.gender}
        </p>
        <p>
          <strong>Age:</strong> {animal.age} years
        </p>
        <p>
          <strong>Weight:</strong> {animal.weight} kg
        </p>
        <p>
          <strong>Price:</strong> {animal.price.toLocaleString()} PKR
        </p>

        <div style={{ marginTop: "20px" }}>
          <button
            onClick={() => onSwitch("buyanimal")}
            style={{
              padding: "10px 20px",
              backgroundColor: "#1D8348",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Buy Now
          </button>

          <button
            onClick={() => onSwitch("cattle")}
            style={{
              marginLeft: "10px",
              padding: "10px 20px",
              backgroundColor: "#555",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Back to Cattle
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnimalDetail;
