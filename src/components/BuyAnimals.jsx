// src/components/BuyAnimals.js
import React from "react";
import "../styles/dashboard.css";

const BuyAnimals = ({ onSwitch, onSelectAnimal }) => {
  const animals = [
    {
      id: 1,
      name: "Brown Cow",
      type: "Cow",
      gender: "Female",
      age: 3,
      weight: 420,
      price: 85000,
      image:
        "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "White Bull",
      type: "Bull",
      gender: "Male",
      age: 4,
      weight: 500,
      price: 105000,
      image:
        "https://images.unsplash.com/photo-1602526215127-33837f4a1e0b?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    onSwitch("login");
  };

  return (
    <div
      className="page-container"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
    >
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">FarmFusion</div>
        <ul className="nav-links">
          <li onClick={() => onSwitch("dashboard")}>Dashboard</li>
          <li onClick={() => onSwitch("myanimals")}>My Animals</li>
          <li onClick={() => onSwitch("animalprogress")}>Animal Progress</li>
          <li onClick={() => onSwitch("breedingrecords")}>Breeding</li>
          <li onClick={() => onSwitch("feedrecords")}>Feed Records</li>
          <li className="active">Buy Animal</li>
          <li onClick={() => onSwitch("myinstallments")}>My Installments</li>
          <li onClick={() => onSwitch("vouchers")}>Vouchers</li>
          <li className="logout" onClick={handleLogout}>Logout</li>
        </ul>
      </nav>

      {/* Animal Cards */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          padding: "40px",
        }}
      >
        {animals.map((animal) => (
          <div
            key={animal.id}
            style={{
              background: "rgba(255,255,255,0.95)",
              borderRadius: "12px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              padding: "15px",
              width: "260px",
              textAlign: "center",
            }}
          >
            <img
              src={animal.image}
              alt={animal.name}
              style={{ width: "100%", borderRadius: "10px", marginBottom: "10px" }}
            />
            <h3>{animal.name}</h3>
            <p>{animal.type}</p>
            <p>Age: {animal.age} years</p>
            <p>Price: {animal.price} PKR</p>
            <button
              onClick={() => onSelectAnimal(animal)}
              style={{
                backgroundColor: "#1D8348",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyAnimals;
