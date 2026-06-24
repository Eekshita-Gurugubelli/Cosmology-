import { useState } from "react";
import "./BlackHoleLab.css";
import bgImage from "../assets/mod6.png";
import msp1Image from "../assets/msp1.png";
import msp2Image from "../assets/msp2.png";
import msp3Image from "../assets/msp3.png";

function BlackHoleLab() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Spacetime & Gravity Page
  if (activeView === "spacetime-gravity") {
    return (
      <div
        className="blackhole-container detail-page"
        style={{ backgroundImage: `url(${msp1Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 2. Black Hole Physics Page
  if (activeView === "blackhole-physics") {
    return (
      <div
        className="blackhole-container detail-page"
        style={{ backgroundImage: `url(${msp2Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 3. Cosmic Effects Page
  if (activeView === "cosmic-effects") {
    return (
      <div
        className="blackhole-container detail-page"
        style={{ backgroundImage: `url(${msp3Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="blackhole-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">🕳️ Black Hole Lab</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("spacetime-gravity")}>
          1. Spacetime & Gravity
        </button>
        <button onClick={() => setActiveView("blackhole-physics")}>
          2. Black Hole Physics
        </button>
        <button onClick={() => setActiveView("cosmic-effects")}>
          3. Cosmic Effects
        </button>
      </div>
    </div>
  );
}

export default BlackHoleLab;