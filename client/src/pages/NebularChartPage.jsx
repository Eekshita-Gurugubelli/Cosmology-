import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import nebBgImage from "../assets/neb.png"; // Import your background image

function NebularChartPage() {
  const [dob, setDob] = useState("");
  const navigate = useNavigate();
  // Handler function for when the button is clicked
  const handleGenerateChart = () => {
    if (!dob) {
      alert("Please enter your Date of Birth first!");
      return;
    }
    navigate("/chart", { state: { userDob: dob } });
    // Add your chart generation logic here
  };

  return (
    <div style={styles.container(nebBgImage)}>
      <div style={styles.card}>
        
        
        <div style={styles.inputGroup}>
          <label htmlFor="dob" style={styles.label}>Enter DOB:</label>
          {/* Native HTML5 input type="date" displays a calendar when clicked */}
          <input
            type="date"
            id="dob"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            style={styles.dateInput}
          />
        </div>

        {/* --- ADDED: Nebular Chart Button --- */}
        <button onClick={handleGenerateChart} style={styles.button}>
          Generate Nebular Chart
        </button>

        {dob && (
          <p style={styles.confirmation}>
            Your Cosmic DOB: <strong>{dob}</strong>
          </p>
        )}
      </div>
    </div>
  );
}

// Inline styles for fast implementation and setup
const styles = {
  container: (bg) => ({
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100vw",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }),
  card: {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    backdropFilter: "blur(8px)",
    padding: "40px",
    borderRadius: "15px",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    textAlign: "center",
    color: "white",
    fontFamily: "sans-serif",
    maxWidth: "400px",
    width: "90%",
  },
  title: {
    margin: "0 0 25px 0",
    fontSize: "24px",
    letterSpacing: "1px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  label: {
    fontSize: "14px",
    color: "#ccc",
  },
  dateInput: {
    padding: "12px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    cursor: "pointer",
    width: "80%",
    textAlign: "center",
    fontWeight: "bold",
  },
  button: {
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#fff",
    background: "linear-gradient(45deg, #8a2be2, #4a00e0)", // Cosmic purple/blue gradient
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(138, 43, 226, 0.4)",
    transition: "transform 0.2s ease",
    width: "88%",
    marginTop: "10px",
  },
  confirmation: {
    marginTop: "20px",
    color: "#4caf50",
    fontSize: "14px",
  },
};

export default NebularChartPage;