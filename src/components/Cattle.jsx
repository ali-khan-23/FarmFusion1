import React, { useState, useEffect } from "react";
import "../styles/cattle.css";

const Cattle = ({ onSwitch, onSelectAnimal }) => {
  const [search, setSearch] = useState("");
  const [cattleList, setCattleList] = useState([]);

  // 🟢 Dummy data (you can replace this later with your API)
  useEffect(() => {
    const dummyData = [
      {
        id: 1,
        name: "Browny",
        type: "Cow",
        gender: "Female",
        age: 4,
        weight: 360,
        price: 50000,
        image:
          "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: 2,
        name: "Tagduu",
        type: "Buffalo",
        gender: "Female",
        age: 5,
        weight: 450,
        price: 100000,
        image:
          "https://images.unsplash.com/photo-1602526215127-33837f4a1e0b?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: 3,
        name: "Blackt",
        type: "Bull",
        gender: "Male",
        age: 6,
        weight: 500,
        price: 150000,
        image:
          "https://images.unsplash.com/photo-1597423244011-b89b6d62b456?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: 4,
        name: "Big Bulls",
        type: "Bull",
        gender: "Male",
        age: 7,
        weight: 550,
        price: 200000,
        image:
          "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: 5,
        name: "Sammy",
        type: "Camel",
        gender: "Male",
        age: 8,
        weight: 700,
        price: 250000,
        image:
          "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: 6,
        name: "Babloo",
        type: "Cow",
        gender: "Female",
        age: 4,
        weight: 370,
        price: 300000,
        image:
          "https://images.unsplash.com/photo-1598373182133-5d8f4f0f2e7d?auto=format&fit=crop&w=400&q=80",
      },
    ];
    setCattleList(dummyData);
  }, []);

  const filtered = cattleList.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.type.toLowerCase().includes(search.toLowerCase()) ||
      c.gender.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="cattle-container">
      {/* 🟢 Navbar */}
      <nav className="navbar">
        <div className="nav-logo">FarmFusion</div>
        <ul className="nav-links">
          <li onClick={() => onSwitch("dashboard")}>Dashboard</li>
          <li className="active">Cattle</li>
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

      <div className="cattle-table-container">
        <h2 className="page-title">Animals Available In Cattle</h2>
        <input
          type="text"
          placeholder="Search by name, type, or gender..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />

        <table className="cattle-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Type</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Weight (kg)</th>
              <th>Price (PKR)</th>
              <th>Buy</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((animal) => (
              <tr key={animal.id}>
                <td>
                  <img
                    src={animal.image}
                    alt={animal.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "6px",
                      objectFit: "cover",
                    }}
                  />
                </td>
                <td>{animal.name}</td>
                <td>{animal.type}</td>
                <td>{animal.gender}</td>
                <td>{animal.age}</td>
                <td>{animal.weight}</td>
                <td>{animal.price.toLocaleString()} PKR</td>
                <td>
                  <button
                    className="buy-btn"
                    onClick={() => {
                      onSelectAnimal(animal);
                      onSwitch("animaldetail");
                    }}
                  >
                    Buy Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No animals found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Cattle;
