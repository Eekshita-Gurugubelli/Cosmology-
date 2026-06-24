import { useState } from "react";
import "./SpaceMissions.css";
import bgImage from "../assets/mod8.png";
import f1Image from "../assets/f1.png"; // Imported background 1
import f2Image from "../assets/f2.png"; // Imported background 2
import f6Image from "../assets/f6.png"; // Imported background 3

function SpaceMissions() {
  const [activeView, setActiveView] = useState("dashboard");

  // 1. Human Spaceflight Page
  if (activeView === "human-spaceflight") {
    return (
      <div
        className="spacemissions-container detail-page"
        style={{ backgroundImage: `url(${f1Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 2. Robotic Exploration Page
  if (activeView === "robotic-exploration") {
    return (
      <div
        className="spacemissions-container detail-page"
        style={{ backgroundImage: `url(${f2Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // 3. Future Missions Page
  if (activeView === "future-missions") {
    return (
      <div
        className="spacemissions-container detail-page"
        style={{ backgroundImage: `url(${f3Image})` }}
      >
        <div className="content-card">
          
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="spacemissions-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">🚀 Space Missions</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("human-spaceflight")}>
          1. Human Spaceflight
        </button>
        <button onClick={() => setActiveView("robotic-exploration")}>
          2. Robotic Exploration
        </button>
        <button onClick={() => setActiveView("future-missions")}>
          3. Future Missions
        </button>
      </div>
    </div>
  );
}

export default SpaceMissions;