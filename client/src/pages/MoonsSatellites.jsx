import { useState } from "react";
import "./MoonsSatellites.css";
import bgImage from "../assets/mod2.png";
import mp11Image from "../assets/mp11.png";
import mp12Image from "../assets/mp12.png";
import mp13Image from "../assets/mp13.png";
import mp14Image from "../assets/mp14.png";
import mp15Image from "../assets/mp15.png";

function MoonsSatellites() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Origin of Moons Page
  if (activeView === "origin-of-moons") {
    return (
      <div
        className="moon-container detail-page"
        style={{ backgroundImage: `url(${mp11Image})` }}
      >
        <div className="content-card">
       
          
        </div>
      </div>
    );
  }

  // 2. Major Solar System Moons Page
  if (activeView === "major-moons") {
    return (
      <div
        className="moon-container detail-page"
        style={{ backgroundImage: `url(${mp12Image})` }}
      >
        <div className="content-card">
          
         
        </div>
      </div>
    );
  }

  // 3. Orbital Motion Page
  if (activeView === "orbital-motion") {
    return (
      <div
        className="moon-container detail-page"
        style={{ backgroundImage: `url(${mp13Image})` }}
      >
        <div className="content-card">
          
         
        </div>
      </div>
    );
  }

  // 4. Artificial Satellites Page
  if (activeView === "artificial-satellites") {
    return (
      <div
        className="moon-container detail-page"
        style={{ backgroundImage: `url(${mp14Image})` }}
      >
        <div className="content-card">
          
          
         
        </div>
      </div>
    );
  }

  // 5. Space-Based Technology Page
  if (activeView === "space-tech") {
    return (
      <div
        className="moon-container detail-page"
        style={{ backgroundImage: `url(${mp15Image})` }}
      >
        <div className="content-card">
          
          

        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="moon-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">🌕 Moons & Satellites</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("origin-of-moons")}>
          1. Origin of Moons
        </button>
        <button onClick={() => setActiveView("major-moons")}>
          2. Major Solar System Moons
        </button>
        <button onClick={() => setActiveView("orbital-motion")}>
          3. Orbital Motion
        </button>
        <button onClick={() => setActiveView("artificial-satellites")}>
          4. Artificial Satellites
        </button>
        <button onClick={() => setActiveView("space-tech")}>
          5. Space-Based Technology
        </button>
      </div>
    </div>
  );
}

export default MoonsSatellites;