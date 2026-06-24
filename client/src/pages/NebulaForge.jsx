import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NebulaForge.css";
import bgImage from "../assets/mod5.png";
import mn1Image from "../assets/mn1.png"; // Imported mn1.png
import mn2Image from "../assets/mn2.png"; // Imported mn2.png

function NebulaForge() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Types of Nebulae Page
  if (activeView === "types-of-nebulae") {
    return (
      <div
        className="nebula-container detail-page"
        style={{ backgroundImage: `url(${mn1Image})` }}
      >
        <div className="content-card">
          
           
          
        </div>
      </div>
    );
  }

  // 2. Star Formation Page
  if (activeView === "star-formation") {
    return (
      <div
        className="nebula-container detail-page"
        style={{ backgroundImage: `url(${mn2Image})` }}
      >
        <div className="content-card">
          
          
          
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="nebula-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">☁️ Nebula Forge</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("types-of-nebulae")}>
          1. Types of Nebulae
        </button>
        <button onClick={() => setActiveView("star-formation")}>
          2. Star Formation
        </button>
        
        {/* 3. Add onClick event handler here */}
        <button onClick={() => navigate("/nebular-chart")}>
          3. Nebular Chart
        </button>
      </div>
    </div>
  );
}

export default NebulaForge;