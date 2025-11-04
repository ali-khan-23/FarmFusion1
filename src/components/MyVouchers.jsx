import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

const MyVouchers = ({ onSwitch }) => {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVouchers = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("http://localhost:5000/api/vouchers", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to load vouchers");

        const data = await res.json();
        setVouchers(data);
      } catch (err) {
        console.error("Vouchers fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVouchers();
  }, []);

  if (loading) return <p className="loading-text">Loading vouchers...</p>;

  return (
    <div className="dashboard-container">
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
          <li className="active">Vouchers</li>
          <li className="logout" onClick={() => onSwitch("login")}>
            Logout
          </li>
        </ul>
      </nav>

      <div className="dashboard-content">
        <h1>🎟️ My Vouchers</h1>

        <div className="card-grid">
          {vouchers.map((v, i) => (
            <div key={i} className="card" style={{ backgroundColor: "#5D6D7E" }}>
              <h3 style={{ color: "#FFD700" }}>{v.month}</h3>
              <p>{v.title}</p>
              <p><strong>Code:</strong> {v.code}</p>
              <p><strong>Discount:</strong> {v.discount}</p>
              <p>{v.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyVouchers;
