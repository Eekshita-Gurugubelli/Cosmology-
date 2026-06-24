import { useState } from "react";
import "./CosmicOrigins.css";
import bgImage from "../assets/mod7.png";
import bg1Image from "../assets/bg1.png"; // Imported background 1
import bg2Image from "../assets/bg2.png"; // Imported background 2
import bg3Image from "../assets/bg3.png"; // Imported background 3

function CosmicOrigins() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Big Bang & Inflation Page
  if (activeView === "big-bang") {
    return (
      <div
        className="cosmic-container detail-page"
        style={{ backgroundImage: `url(${bg1Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 2. Evolution of the Universe Page
  if (activeView === "evolution") {
    return (
      <div
        className="cosmic-container detail-page"
        style={{ backgroundImage: `url(${bg2Image})` }}
      >
        <div className="content-card">
          
          
        </div>
      </div>
    );
  }

  // 3. Cosmic Expansion Page
  if (activeView === "expansion") {
    return (
      <div
        className="cosmic-container detail-page"
        style={{ backgroundImage: `url(${bg3Image})` }}
      >
        <div className="content-card">
          
          
           
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="cosmic-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">💥 Cosmic Origins</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("big-bang")}>
          1. Big Bang & Inflation
        </button>
        <button onClick={() => setActiveView("evolution")}>
          2. Evolution of the Universe
        </button>
        <button onClick={() => setActiveView("expansion")}>
          3. Cosmic Expansion
        </button>
      </div>
    </div>
  );
}

export default CosmicOrigins;