import { useState } from "react";
import "./StellarEvolution.css";
import bgImage from "../assets/mod3.png";
import mj1Image from "../assets/mj1.png";
import mj2Image from "../assets/mj2.png";
import mj3Image from "../assets/mj3.png";
import mj4Image from "../assets/mj4.png";
import mj5Image from "../assets/mj5.png";

function StellarEvolution() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Stellar Birth Page
  if (activeView === "stellar-birth") {
    return (
      <div
        className="stellar-container detail-page"
        style={{ backgroundImage: `url(${mj1Image})` }}
      >
        <div className="content-card">
          
      
        </div>
      </div>
    );
  }

  // 2. Main Sequence Stars Page
  if (activeView === "main-sequence") {
    return (
      <div
        className="stellar-container detail-page"
        style={{ backgroundImage: `url(${mj2Image})` }}
      >
        <div className="content-card">
          <h1 className="detail-title">2. Main Sequence Stars</h1>
          
          
        </div>
      </div>
    );
  }

  // 3. Giant Stars Page
  if (activeView === "giant-stars") {
    return (
      <div
        className="stellar-container detail-page"
        style={{ backgroundImage: `url(${mj3Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 4. Supernova Explosions Page
  if (activeView === "supernova") {
    return (
      <div
        className="stellar-container detail-page"
        style={{ backgroundImage: `url(${mj4Image})` }}
      >
        <div className="content-card">
          
         
          
        </div>
      </div>
    );
  }

  // 5. Stellar Remnants Page
  if (activeView === "remnants") {
    return (
      <div
        className="stellar-container detail-page"
        style={{ backgroundImage: `url(${mj5Image})` }}
      >
        <div className="content-card">
          
         
         
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="stellar-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">⭐ Stellar Evolution</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("stellar-birth")}>
          1. Stellar Birth
        </button>
        <button onClick={() => setActiveView("main-sequence")}>
          2. Main Sequence Stars
        </button>
        <button onClick={() => setActiveView("giant-stars")}>
          3. Giant Stars
        </button>
        <button onClick={() => setActiveView("supernova")}>
          4. Supernova Explosions
        </button>
        <button onClick={() => setActiveView("remnants")}>
          5. Stellar Remnants
        </button>
      </div>
    </div>
  );
}

export default StellarEvolution;