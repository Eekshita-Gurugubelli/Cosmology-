import { useState } from "react";
import "./GalacticStructures.css";
import bgImage from "../assets/mod4.png";
import mg1Image from "../assets/mg1.png";
import mg2Image from "../assets/mg2.png";
import mg3Image from "../assets/mg3.png";
import mg4Image from "../assets/mg4.png";
import mg5Image from "../assets/mg5.png";

function GalacticStructures() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Galaxy Formation Page
  if (activeView === "galaxy-formation") {
    return (
      <div
        className="galactic-container detail-page"
        style={{ backgroundImage: `url(${mg1Image})` }}
      >
        <div className="content-card">
          
          
          
        </div>
      </div>
    );
  }

  // 2. Spiral Galaxies Page
  if (activeView === "spiral-galaxies") {
    return (
      <div
        className="galactic-container detail-page"
        style={{ backgroundImage: `url(${mg2Image})` }}
      >
        <div className="content-card">
         
         
         
        </div>
      </div>
    );
  }

  // 3. Elliptical & Irregular Galaxies Page
  if (activeView === "elliptical-irregular") {
    return (
      <div
        className="galactic-container detail-page"
        style={{ backgroundImage: `url(${mg3Image})` }}
      >
        <div className="content-card">
          
          
          
        </div>
      </div>
    );
  }

  // 4. Galactic Clusters Page
  if (activeView === "galactic-clusters") {
    return (
      <div
        className="galactic-container detail-page"
        style={{ backgroundImage: `url(${mg4Image})` }}
      >
        <div className="content-card">
          
         
         
        </div>
      </div>
    );
  }

  // 5. Cosmic Web Page
  if (activeView === "cosmic-web") {
    return (
      <div
        className="galactic-container detail-page"
        style={{ backgroundImage: `url(${mg5Image})` }}
      >
        <div className="content-card">
          
          
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="galactic-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">🌌 Galactic Structures</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("galaxy-formation")}>
          1. Galaxy Formation
        </button>
        <button onClick={() => setActiveView("spiral-galaxies")}>
          2. Spiral Galaxies
        </button>
        <button onClick={() => setActiveView("elliptical-irregular")}>
          3. Elliptical & Irregular Galaxies
        </button>
        <button onClick={() => setActiveView("galactic-clusters")}>
          4. Galactic Clusters
        </button>
        <button onClick={() => setActiveView("cosmic-web")}>
          5. Cosmic Web
        </button>
      </div>
    </div>
  );
}

export default GalacticStructures;