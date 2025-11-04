import React, { useState } from "react";
import "../styles/breedingrecords.css";

const BreedingRecords = ({ onSwitch }) => {
  const [search, setSearch] = useState("");

  // 🐄 Dummy breeding data
  const breedingData = [
    {
      animalId: "COW-101",
      partnerId: "BULL-201",
      breedDate: "2024-01-15",
      expectedDelivery: "2024-10-20",
      notes: "Healthy cow, first breeding cycle.",
    },
    {
      animalId: "COW-102",
      partnerId: "BULL-202",
      breedDate: "2024-02-05",
      expectedDelivery: "2024-11-10",
      notes: "High-yield cow, closely monitored.",
    },
    {
      animalId: "COW-103",
      partnerId: "BULL-201",
      breedDate: "2024-03-12",
      expectedDelivery: "2024-12-17",
      notes: "Artificial insemination successful.",
    },
  ];

  // 🔍 Filter by search term
  const filtered = breedingData.filter(
    (item) =>
      item.animalId.toLowerCase().includes(search.toLowerCase()) ||
      item.partnerId.toLowerCase().includes(search.toLowerCase()) ||
      item.notes.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="breeding-container">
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
          <li onClick={() => onSwitch("buy")}>Buy Animal</li>
          <li onClick={() => onSwitch("installments")}>My Installments</li>
          <li onClick={() => onSwitch("vouchers")}>Vouchers</li>
          <li
            className="logout"
            onClick={() => {
              localStorage.removeItem("token");
              onSwitch("login");
            }}
          >
            Logout
          </li>
        </ul>
      </nav>

      {/* ✅ Page Title */}
      <div className="breeding-content">
        <h2>🐄 Breeding Records</h2>

        {/* 🔍 Search bar */}
        <input
          type="text"
          placeholder="Search by animal ID, partner ID, or notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />

        {/* 📋 Table */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Animal ID</th>
                <th>Partner ID</th>
                <th>Breed Date</th>
                <th>Expected Delivery</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, index) => (
                <tr key={index}>
                  <td>{item.animalId}</td>
                  <td>{item.partnerId}</td>
                  <td>{item.breedDate}</td>
                  <td>{item.expectedDelivery}</td>
                  <td>{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BreedingRecords;
