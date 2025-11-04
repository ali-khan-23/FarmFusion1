import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

const MyInstallments = ({ onSwitch }) => {
  const [installments, setInstallments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchInstallments = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("http://localhost:5000/api/installments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch installments");
        const data = await res.json();
        setInstallments(data);
      } catch (err) {
        console.error("Installment fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInstallments();
  }, []);

  if (loading) return <p className="loading-text">Loading installments...</p>;

  const filtered = installments.filter((item) =>
    item.animal.toLowerCase().includes(search.toLowerCase())
  );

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
          <li className="active">My Installments</li>
          <li onClick={() => onSwitch("vouchers")}>Vouchers</li>
          <li className="logout" onClick={() => onSwitch("login")}>Logout</li>
        </ul>
      </nav>

      <div className="dashboard-content">
        <h1>📄 My Installments</h1>
        <input
          type="text"
          placeholder="Search installments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />

        <table className="installments-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Animal</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.animal}</td>
                <td>💵 {item.amount}</td>
                <td>
                  <span
                    className={`status ${
                      item.status === "paid"
                        ? "status-paid"
                        : item.status === "pending"
                        ? "status-pending"
                        : "status-overdue"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyInstallments;
