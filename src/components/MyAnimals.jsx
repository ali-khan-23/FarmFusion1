import React, { useState } from "react";
import "../styles/myanimals.css";

const MyAnimals = ({ onSwitch }) => {
  // ✅ Dummy data
  const dummyAnimals = [
    { id: 1, name: "Cow Alpha", type: "Cow", price: 80000, purchaseDate: "2025-01-05" },
    { id: 2, name: "Buffalo Beta", type: "Buffalo", price: 95000, purchaseDate: "2025-02-10" },
    { id: 3, name: "Goat Gamma", type: "Goat", price: 25000, purchaseDate: "2025-03-15" },
    { id: 4, name: "Sheep Delta", type: "Sheep", price: 30000, purchaseDate: "2025-04-12" },
    { id: 5, name: "Camel Echo", type: "Camel", price: 120000, purchaseDate: "2025-05-01" },
  ];

  const [animals] = useState(dummyAnimals);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("👋 Logged out successfully!");
    onSwitch("login");
  };

  return (
    <div className="my-animals-container">
      {/* ✅ Navbar (same as dashboard) */}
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

      {/* ✅ Page Heading */}
      <h2>🐄 My Animals</h2>

      {/* ✅ Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Animal Name</th>
              <th>Type</th>
              <th>Price</th>
              <th>Purchase Date</th>
            </tr>
          </thead>
          <tbody>
            {animals.map((a, index) => (
              <tr key={a.id}>
                <td>{index + 1}</td>
                <td>{a.name}</td>
                <td>{a.type}</td>
                <td>{a.price.toLocaleString()} PKR</td>
                <td>{new Date(a.purchaseDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyAnimals;
