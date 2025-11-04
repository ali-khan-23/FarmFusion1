import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import MyAnimals from "./components/MyAnimals";
import AnimalProgress from "./components/AnimalProgress";
import BreedingRecords from "./components/BreedingRecords";
import FeedRecords from "./components/FeedRecords";
import Login from "./components/Login";
import Register from "./components/Register"; // 🟢 ADD THIS
import BuyAnimals from "./components/BuyAnimals";
import AnimalDetail from "./components/AnimalDetail";
import BuyAnimal from "./components/BuyAnimal";
import MyVouchers from "./components/MyVouchers";
import MyInstallments from "./components/MyInstallments";
import Cattle from "./components/Cattle";

function App() {
  const [page, setPage] = useState("login");
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  return (
    <div>
      {/* 🟢 ADD THIS LINE */}
      {page === "register" && <Register onSwitch={setPage} />}

      {page === "login" && <Login onSwitch={setPage} />}
      {page === "dashboard" && <Dashboard onSwitch={setPage} />}
      {page === "myanimals" && <MyAnimals onSwitch={setPage} />}
      {page === "animalprogress" && <AnimalProgress onSwitch={setPage} />}
      {page === "breedingrecords" && <BreedingRecords onSwitch={setPage} />}
      {page === "feedrecords" && <FeedRecords onSwitch={setPage} />}
      {page === "vouchers" && <MyVouchers onSwitch={setPage} />}
      {page === "myinstallments" && <MyInstallments onSwitch={setPage} />}
{page === "cattle" && (
  <Cattle
    onSwitch={setPage}
    onSelectAnimal={(animal) => {
      setSelectedAnimal(animal);
      setPage("animaldetail");
    }}
  />
)}

      {/* 🐄 All animals listing page */}
      {page === "buyanimals" && (
        <BuyAnimals
          onSwitch={setPage}
          onSelectAnimal={(animal) => {
            setSelectedAnimal(animal);
            setPage("animaldetail");
          }}
        />
      )}

      {/* 🐂 Individual animal detail page */}
      {page === "animaldetail" && (
        <AnimalDetail animal={selectedAnimal} onSwitch={setPage} />
      )}

      {/* 🛒 Buy single animal page */}
      {page === "buyanimal" && <BuyAnimal onSwitch={setPage} />}
    </div>
  );
}

export default App;
