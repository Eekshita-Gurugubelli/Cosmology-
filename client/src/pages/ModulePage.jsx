import "./ModulePage.css";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/mod.png";

function ModulePage() {
    const navigate = useNavigate();
  return (
    <div
      className="module-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="title">SPACE EXPLORER</h1>

      <div className="button-grid">

        <button onClick={() => navigate("/planetary-worlds")}>
  🪐 Planetary Worlds
</button>
        <button onClick={() => navigate("/moons-satellites")}>
  🌕 Moons & Satellites
</button>

        <button onClick={() => navigate("/stellar-evolution")}>
  ⭐ Stellar Evolution
</button>
        <button onClick={() => navigate("/galactic-structures")}>
  🌌 Galactic Structures
</button>

        <button onClick={() => navigate("/nebula-forge")}>
  ☁️ Nebula Forge
</button>
        <button onClick={() => navigate("/black-hole-lab")}>
  🕳️ Black Hole Lab
</button>

        <button onClick={() => navigate("/cosmic-origins")}>
  💥 Cosmic Origins
</button>
        
        <button onClick={() => navigate("/space-missions")}>
  🚀 Space Missions
</button>
        
        <button onClick={() => navigate("/legends-of-space")}>
  👨‍🔬 Legends of Space
</button>
        
        <button onClick={() => navigate("/deep-space-mysteries")}>
  🌠 Deep Space Mysteries
</button>

      </div>
    </div>
  );
}

export default ModulePage;