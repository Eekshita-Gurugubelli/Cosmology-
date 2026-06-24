import { useState } from "react";
import "./LegendsOfSpace.css";
import bgImage from "../assets/mod9.png";
import l1Image from "../assets/l1.png"; // Imported background 1
import l2Image from "../assets/l2.png"; // Imported background 2
import l3Image from "../assets/l3.png"; // Imported background 3

function LegendsOfSpace() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Foundations of Astronomy Page
  if (activeView === "foundations") {
    return (
      <div
        className="legends-of-container detail-page"
        style={{ backgroundImage: `url(${l1Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 2. Modern Cosmology Pioneers Page
  if (activeView === "pioneers") {
    return (
      <div
        className="legends-of-container detail-page"
        style={{ backgroundImage: `url(${l2Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 3. Contemporary Space Scientists Page
  if (activeView === "contemporary") {
    return (
      <div
        className="legends-of-container detail-page"
        style={{ backgroundImage: `url(${l3Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="legends-of-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">👨‍🔬 Legends of Space</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("foundations")}>
          1. Foundations of Astronomy
        </button>
        <button onClick={() => setActiveView("pioneers")}>
          2. Modern Cosmology Pioneers
        </button>
        <button onClick={() => setActiveView("contemporary")}>
          3. Contemporary Space Scientists
        </button>
      </div>
    </div>
  );
}

export default LegendsOfSpace;