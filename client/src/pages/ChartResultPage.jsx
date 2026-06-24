import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import nebBgImage from "../assets/neb.png";

function ChartResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const dob = location.state?.userDob;

  // Arrays of cosmic variations to dynamically pull from
  const quadrants = ["Alpha-IV", "Omega-Prime", "Zeta-Nexus", "Cosmo-Centauri", "Orion-Sextant"];
  const cores = ["Orion Spark", "Andromeda Helix", "Nebular Pulsar", "Supernova Core", "Cosmic Phoenix"];
  const stones = ["Stardust Sapphire", "Astral Amethyst", "Solar Topaz", "Lunar Jade", "Celestial Obsidian"];
  const energies = ["High Resonance", "Balanced Luminescence", "Deep Astral Gravity", "Solar Flare Spike"];

  const getCosmicIndex = (dateString, poolSize) => {
    if (!dateString) return 0;
    const digitSum = dateString
      .replace(/-/g, "")
      .split("")
      .reduce((sum, char) => sum + parseInt(char, 10), 0);
    return digitSum % poolSize;
  };

  const index = getCosmicIndex(dob, 4); 
  const cosmicQuadrant = quadrants[index];
  const cosmicCore = cores[(index + 2) % cores.length]; 
  const cosmicStone = stones[(index + 1) % stones.length];
  const cosmicEnergy = energies[(index + 3) % energies.length];

  // 1. LOGOUT HANDLER FUNCTION
  const handleLogout = () => {
    // Navigates to home ("/") and clears out the browser history stack for this path
    navigate("/", { replace: true });
  };

  return (
    <div style={styles.container}>
      
      {/* 2. TOP RIGHT LOGOUT BUTTON CONTAINER */}
      <div style={styles.topBar}>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout 🚪
        </button>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>🌌 Your Nebular Chart</h2>
        <p style={styles.text}>Calculated for Cosmic Node: <strong>{dob || "Unknown"}</strong></p>
        
        <div style={styles.chartPlaceholder}>
          <div style={styles.dataRow}>
            <span style={styles.label}>Stellar Quadrant:</span>
            <span style={styles.value}>{cosmicQuadrant}</span>
          </div>
          <div style={styles.dataRow}>
            <span style={styles.label}>Nebula Core:</span>
            <span style={styles.value}>{cosmicCore}</span>
          </div>
          <div style={styles.dataRow}>
            <span style={styles.label}>Cosmic Element:</span>
            <span style={styles.value}>{cosmicStone}</span>
          </div>
          <div style={styles.dataRow}>
            <span style={styles.label}>Energy Matrix:</span>
            <span style={styles.value}>{cosmicEnergy}</span>
          </div>
        </div>

        <button onClick={() => navigate(-1)} style={styles.backButton}>
          Recalibrate Alignment (Go Back)
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundImage: `url(${nebBgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    width: "100vw",
    height: "100vh",
    display: "flex",
    flexDirection: "column", // Stack topBar and centering grid vertically
    justifyContent: "center",
    alignItems: "center",
    position: "relative", // Needed for absolute placement inside it
  },
  /* --- STYLING FOR TOP BAR AND LOGOUT BUTTON --- */
  topBar: {
    position: "absolute",
    top: "20px",
    right: "20px",
    zIndex: 10,
  },
  logoutButton: {
    padding: "8px 16px",
    backgroundColor: "rgba(255, 75, 75, 0.25)",
    color: "#ff6b6b",
    border: "1px solid rgba(255, 75, 75, 0.4)",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s ease",
    backdropFilter: "blur(4px)",
  },
  card: {
    backgroundColor: "rgba(12, 10, 28, 0.85)",
    backdropFilter: "blur(12px)",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    color: "white",
    fontFamily: "sans-serif",
    maxWidth: "420px",
    width: "90%",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
  },
  title: { color: "#e0aaff", fontSize: "22px", marginBottom: "15px", letterSpacing: "1px" },
  text: { color: "#b9b6df", fontSize: "14px", marginBottom: "25px" },
  chartPlaceholder: {
    backgroundColor: "rgba(255,255,255,0.04)",
    padding: "20px",
    borderRadius: "12px",
    margin: "20px 0",
    textAlign: "left",
    border: "1px solid rgba(255,255,255,0.05)"
  },
  dataRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  label: { color: "#9d4edd", fontSize: "13px", textTransform: "uppercase", fontWeight: "600" },
  value: { color: "#fff", fontSize: "15px", fontWeight: "bold" },
  backButton: {
    marginTop: "15px",
    padding: "12px 24px",
    background: "linear-gradient(45deg, #7b2cbf, #4a00e0)",
    color: "white",
    border: "none",
    borderRadius: "25px",
    fontWeight: "bold",
    cursor: "pointer",
    width: "100%",
    boxShadow: "0 4px 15px rgba(123, 44, 191, 0.3)"
  }
};

export default ChartResultPage;