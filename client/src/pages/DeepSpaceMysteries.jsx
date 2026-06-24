import { useState } from "react";
import "./DeepSpaceMysteries.css";
import bgImage from "../assets/mod10.png";
import u1Image from "../assets/u1.png"; // Imported background 1
import u2Image from "../assets/u2.png"; // Imported background 2
import u3Image from "../assets/u3.png"; // Imported background 3

function DeepSpaceMysteries() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Dark Matter & Dark Energy Page
  if (activeView === "dark-physics") {
    return (
      <div
        className="deep-container detail-page"
        style={{ backgroundImage: `url(${u1Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 2. Wormholes & Multiverse Page
  if (activeView === "wormholes-multiverse") {
    return (
      <div
        className="deep-container detail-page"
        style={{ backgroundImage: `url(${u2Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 3. Fate of the Universe Page
  if (activeView === "universe-fate") {
    return (
      <div
        className="deep-container detail-page"
        style={{ backgroundImage: `url(${u3Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="deep-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">🌠 Deep Space Mysteries</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("dark-physics")}>
          1. Dark Matter & Dark Energy
        </button>
        <button onClick={() => setActiveView("wormholes-multiverse")}>
          2. Wormholes & Multiverse
        </button>
        <button onClick={() => setActiveView("universe-fate")}>
          3. Fate of the Universe
        </button>
      </div>
    </div>
  );
}

export default DeepSpaceMysteries;