import React, { useState } from "react";
import "../styles/animalprogress.css";

const AnimalProgress = ({ onSwitch }) => {
  const [search, setSearch] = useState("");

  // ✅ Dummy Data
  const animals = [
    {
      id: 1,
      image: "/images/cow1.jpg",
      video: "/videos/cow1.mp4",
      name: "Cow 1",
      weight: "150kg",
      disease: "Healthy",
      feed: "Grass & Supplements",
    },
    {
      id: 2,
      image: "/images/cow2.jpg",
      video: "/videos/cow2.mp4",
      name: "Cow 2",
      weight: "200kg",
      disease: "Mild Fever",
      feed: "Corn & Hay",
    },
    {
      id: 3,
      image: "/images/buffalo1.jpg",
      video: "/videos/buffalo1.mp4",
      name: "Buffalo 1",
      weight: "250kg",
      disease: "Healthy",
      feed: "Grain Mix",
    },
  ];

  // ✅ Search Filter
  const filteredAnimals = animals.filter((a) =>
    [a.name, a.weight, a.disease, a.feed]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("👋 Logged out successfully!");
    onSwitch("login");
  };

  return (
    <div className="animal-progress-container">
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

      {/* ✅ Table Section */}
      <div className="progress-table-wrapper">
        <h2>🐄 Animal Progress</h2>
        <input
          type="text"
          placeholder="Search by name, weight, disease, feed..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Video</th>
                <th>Name</th>
                <th>Weight</th>
                <th>Disease</th>
                <th>Feed Record</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnimals.length > 0 ? (
                filteredAnimals.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <img src={a.image} alt={a.name} className="animal-img" />
                    </td>
                    <td>
                      <video width="80" height="50" controls>
                        <source src={a.video} type="video/mp4" />
                      </video>
                    </td>
                    <td>{a.name}</td>
                    <td>{a.weight}</td>
                    <td>{a.disease}</td>
                    <td>{a.feed}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No matching animals found 🐮</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnimalProgress;
