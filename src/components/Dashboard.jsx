import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

const Dashboard = ({ onSwitch }) => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("👋 Logged out successfully!");
    onSwitch("login");
  };

  // ✅ Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("http://localhost:5000/api/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to load dashboard data");

        const data = await res.json();

        // ✅ Add route key for direct navigation
        const formattedCards = [
          { title: "My Animals", count: data.animals, color: "#004AAD", icon: "📋", route: "myanimals" },
          { title: "Cattle", count: data.cattle, color: "#0074E4", icon: "🐄", route: "cattle" },
          { title: "Animal Progress", count: data.progress || 3, color: "#1D8348", icon: "📈", route: "animalprogress" },
          { title: "My Installments", count: data.installments, color: "#B7950B", icon: "💰", route: "myinstallments" },
          { title: "My Vouchers", count: data.vouchers, color: "#CA6F1E", icon: "🎁", route: "vouchers" },
          { title: "Breeding", count: data.breeding, color: "#922B21", icon: "❤️", route: "breedingrecords" },
          { title: "Feed Records", count: data.feedRecords, color: "#117A65", icon: "🌿", route: "feedrecords" },
          { title: "Buy Now", count: "", color: "#4A148C", icon: "🛒", route: "buyanimal" },
        ];

        setCards(formattedCards);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <p className="loading-text">Loading dashboard...</p>;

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

      {/* ✅ Dashboard content */}
      <div className="dashboard-content">
        <h1>Welcome to Your Dashboard</h1>

        <div className="card-grid">
          {cards.map((card, index) => (
            <div
              key={index}
              className="card"
              style={{
                backgroundColor: card.color,
                cursor: card.route ? "pointer" : "default",
                transition: "transform 0.2s",
              }}
              onClick={() => card.route && onSwitch(card.route)}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <div className="icon">{card.icon}</div>
              <h3>{card.title}</h3>
              {card.count !== "" && <p>{card.count}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
