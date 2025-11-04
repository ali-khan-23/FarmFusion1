import React, { useState } from "react";
import "../styles/dashboard.css"; // ✅ for navbar styles
import "../styles/myanimals.css"; // ✅ for table layout

const FeedRecords = ({ onSwitch }) => {
  const [search, setSearch] = useState("");

  const feedData = [
    { id: "FR-001", animalId: "COW-101", feedType: "Hay", quantity: "25 kg", dateGiven: "08/01/2024", notes: "Morning feeding, good appetite" },
    { id: "FR-002", animalId: "COW-102", feedType: "Grain Mix", quantity: "18 kg", dateGiven: "08/02/2024", notes: "Added vitamins" },
    { id: "FR-003", animalId: "BULL-201", feedType: "Silage", quantity: "30 kg", dateGiven: "08/03/2024", notes: "Evening feed, ate fully" },
    { id: "FR-004", animalId: "CALF-301", feedType: "Milk Replacer", quantity: "6 L", dateGiven: "08/04/2024", notes: "Young calf, healthy intake" },
  ];

  const filteredData = feedData.filter(
    (record) =>
      record.animalId.toLowerCase().includes(search.toLowerCase()) ||
      record.feedType.toLowerCase().includes(search.toLowerCase()) ||
      record.notes.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("👋 Logged out successfully!");
    onSwitch("login");
  };

  return (
    <div className="dashboard-container">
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

      {/* ✅ Feed Records Table */}
      <div className="my-animals-container">
        <h2>🥩 Animal Feed Records</h2>
        <input
          type="text"
          placeholder="🔍 Search feeds..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px",
            width: "60%",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginBottom: "15px",
          }}
        />

        <table>
          <thead>
            <tr>
              <th>Feed ID</th>
              <th>Animal ID</th>
              <th>Feed Type</th>
              <th>Quantity</th>
              <th>Date Given</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.animalId}</td>
                <td>{record.feedType}</td>
                <td>{record.quantity}</td>
                <td>{record.dateGiven}</td>
                <td>{record.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FeedRecords;
