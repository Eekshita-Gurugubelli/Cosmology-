import { useState } from "react";
import "./PlanetaryWorlds.css";
import bgImage from "../assets/mod1.png";
import mp1Image from "../assets/mp1.png";
import mp2Image from "../assets/mp2.png";
import mp3Image from "../assets/mp3.png";
import mp4Image from "../assets/mp4.png";
import mp5Image from "../assets/mp5.png"; // Imported the final background image

function PlanetaryWorlds() {
  const [activeView, setActiveView] = useState("dashboard");

  // Condition to render the "Planet Formation" view page
  if (activeView === "planet-formation") {
    return (
      <div
        className="planetary-container detail-page"
        style={{ backgroundImage: `url(${mp1Image})` }} // Uses mp1.png as background
      >
        <div className="content-card">
          <h1 className="detail-title">1. Planet Formation</h1>
          <p className="intro-text">
            This section should cover how planets are born and evolve from cosmic dust into massive celestial bodies.
          </p>

          <div className="topic-section">
            <h3>The Nebular Hypothesis</h3>
            <p>
              How a spinning cloud of gas and dust (a solar nebula) collapses under gravity to form a star and a surrounding protoplanetary disk.
            </p>
          </div>

          <div className="topic-section">
            <h3>Accretion Process</h3>
            <p>
              How electrostatic forces and collisions cause tiny dust grains to clump together into planetesimals, then protoplanets, and finally full-sized planets.
            </p>
          </div>

          <div className="topic-section">
            <h3>The Frost Line (Ice Line)</h3>
            <p>
              The specific distance from the central star where it becomes cold enough for volatile compounds (like water, ammonia, and methane) to condense into solid ice grains. This explains why rocky planets form closer to the star and gas giants form further out.
            </p>
          </div>

          <div className="topic-section">
            <h3>Planetary Differentiation</h3>
            <p>
              How young, molten planets separate into layers based on density—heavy metals (like iron and nickel) sink to form the core, while lighter silicate materials rise to form the mantle and crust.
            </p>
          </div>

          <button className="back-button" onClick={() => setActiveView("dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Condition to render the "Types of Planets" view page
  if (activeView === "types-of-planets") {
    return (
      <div
        className="planetary-container detail-page"
        style={{ backgroundImage: `url(${mp2Image})` }} // Uses mp2.png as background
      >
        <div className="content-card">
          <h1 className="detail-title">2. Types of Planets</h1>

          <div className="topic-section">
            <h3>Terrestrial (Rocky)</h3>
            <ul>
              <li><strong>Composition:</strong> Rock and metal.</li>
              <li><strong>Surface:</strong> Solid ground you can stand on.</li>
              <li><strong>Traits:</strong> Hotter temperatures, close to the Sun, few or no moons.</li>
              <li><strong>Examples:</strong> Earth, Mars, Venus, Mercury.</li>
            </ul>
          </div>

          <div className="topic-section">
            <h3>Gas Giants (Jovian)</h3>
            <ul>
              <li><strong>Composition:</strong> Mostly hydrogen and helium gas.</li>
              <li><strong>Surface:</strong> No solid ground; just swirling, crushing gas.</li>
              <li><strong>Traits:</strong> Enormous size, violent storms, dozens of moons.</li>
              <li><strong>Examples:</strong> Jupiter, Saturn.</li>
            </ul>
          </div>

          <div className="topic-section">
            <h3>Ice Giants (Frozen)</h3>
            <ul>
              <li><strong>Composition:</strong> Water, ammonia, and methane ice.</li>
              <li><strong>Surface:</strong> Slushy, super-dense, frozen mantles.</li>
              <li><strong>Traits:</strong> Extreme cold, faint rings, deep blue colors.</li>
              <li><strong>Examples:</strong> Uranus, Neptune.</li>
            </ul>
          </div>

          <div className="topic-section">
            <h3>Exoplanets (Alien Worlds)</h3>
            <ul>
              <li><strong>Composition:</strong> Wildly diverse (rock, gas, lava, or water).</li>
              <li><strong>Location:</strong> Orbiting distant stars outside our solar system.</li>
              <li><strong>Traits:</strong> Range from "Super-Earths" to "Rogue Planets" drifting alone in the dark.</li>
              <li><strong>Examples:</strong> TRAPPIST-1e, Proxima Centauri b.</li>
            </ul>
          </div>

          <button className="back-button" onClick={() => setActiveView("dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Condition to render the "Atmospheres & Weather" view page
  if (activeView === "atmospheres-weather") {
    return (
      <div
        className="planetary-container detail-page"
        style={{ backgroundImage: `url(${mp3Image})` }} // Uses mp3.png as background
      >
        <div className="content-card">
          <h1 className="detail-title">3. Atmospheres & Weather</h1>
          
          <div className="topic-section">
            <h3>1. The Atmosphere: Earth’s Protective Blanket</h3>
            <p className="intro-text">
              The atmosphere is a layer of gases surrounding Earth, held in place by gravity. It acts as a shield against harmful solar radiation and keeps our planet at a livable temperature.
            </p>
            
            <h4>Composition of Air</h4>
            <ul>
              <li><strong>Nitrogen (N₂):</strong> 78%</li>
              <li><strong>Oxygen (O₂):</strong> 21%</li>
              <li><strong>Other Gases:</strong> 1% (includes Argon, Carbon Dioxide, and water vapor)</li>
            </ul>

            <h4>The 5 Layers (From Ground to Space)</h4>
            <ul>
              <li><strong>Troposphere:</strong> The lowest layer. This is where all weather happens and where we live.</li>
              <li><strong>Stratosphere:</strong> Contains the ozone layer, which absorbs harmful UV rays. Airplanes love flying here because it's stable.</li>
              <li><strong>Mesosphere:</strong> The coldest layer. This is where meteors burn up upon entry.</li>
              <li><strong>Thermosphere:</strong> Extremely hot and contains the Ionosphere (where the Northern Lights happen).</li>
              <li><strong>Exosphere:</strong> The outermost edge that gradually fades into deep space.</li>
            </ul>
          </div>

          <div className="topic-section">
            <h3>2. Weather: The Atmosphere's Daily Mood</h3>
            <p className="intro-text">
              While "climate" is the long-term pattern of weather over decades, weather is the day-to-day state of the atmosphere at a specific time and place.
            </p>

            <h4>The 4 Main Ingredients of Weather</h4>
            <p>To get weather, you need a mix of these fundamental elements:</p>
            <ul>
              <li><strong>Temperature:</strong> How hot or cold the air is (driven by how much sunlight hits the area).</li>
              <li>
                <strong>Air Pressure:</strong> The weight of the air pressing down on Earth.
                <ul>
                  <li><em>High Pressure</em> usually brings clear, sunny skies.</li>
                  <li><em>Low Pressure</em> usually brings clouds, rain, and storms.</li>
                </ul>
              </li>
              <li><strong>Wind:</strong> Air moving from high-pressure areas to low-pressure areas.</li>
              <li><strong>Moisture (Humidity & Precipitation):</strong> Water vapor in the air that condenses into clouds and falls as rain, snow, sleet, or hail.</li>
            </ul>

            <blockquote>
              <strong>Summary in a Nutshell:</strong> The sun heats the Earth unevenly, which creates changes in air pressure and temperature. The atmosphere constantly moves air around to try and balance this out—and that movement is exactly what we experience as weather.
            </blockquote>
          </div>

          <button className="back-button" onClick={() => setActiveView("dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Condition to render the "Surface Features" view page
  if (activeView === "surface-features") {
    return (
      <div
        className="planetary-container detail-page"
        style={{ backgroundImage: `url(${mp4Image})` }} // Uses mp4.png as background
      >
        <div className="content-card">
          <h1 className="detail-title">4. Surface Features</h1>

          <div className="topic-section">
            <h3>1. It is Almost All Surface</h3>
            <p>
              For a large object (like a brick), most of the matter is trapped on the inside. But when you break matter down into a tiny speck, almost all of its atoms end up on the outside.
            </p>
            <p>
              Because these surface atoms are exposed to the open air, they are highly energetic, restless, and ready to react with anything that touches them.
            </p>
          </div>

          <div className="topic-section">
            <h3>2. Microscopic "Hills and Valleys"</h3>
            <p>
              No matter how smooth a tiny particle looks, if you zoom in, it looks like a mountain range. These tiny surface features (called roughness or asperities) change how the particle behaves:
            </p>
            <ul>
              <li><strong>Stickiness:</strong> Tiny bits of matter stick to things easily because their surface shapes allow them to lock into other surfaces using weak atomic forces (called Van der Waals forces).</li>
              <li><strong>Friction:</strong> How easily a tiny particle slides or rolls depends entirely on these microscopic bumps.</li>
            </ul>
          </div>

          <div className="topic-section">
            <h3>3. Static Electricity Takes Over</h3>
            <p>
              For large objects, gravity is the dominant force. But for a very little bit of matter, gravity barely pulls on it. Instead, static electricity on its surface takes over. This is why small dust particles can defy gravity and stick to your TV screen or ceiling.
            </p>
          </div>

          <button className="back-button" onClick={() => setActiveView("dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Condition to render the "Habitable Worlds" view page
  if (activeView === "habitable-worlds") {
    return (
      <div
        className="planetary-container detail-page"
        style={{ backgroundImage: `url(${mp5Image})` }} // Uses mp5.png as background
      >
        <div className="content-card">
          <h1 className="detail-title">5. Habitable Worlds</h1>

          <div className="topic-section">
            <h3>1. Building the Planet</h3>
            <p>
              At the atomic scale, small matter has massive surface energy. Because tiny dust grains in space have so much exposed surface area, they easily stick together when they collide. This surface-level "stickiness" is what allowed cosmic dust to clump together and build the Earth 4.5 billion years ago.
            </p>
          </div>

          <div className="topic-section">
            <h3>2. Creating the Oceans</h3>
            <p>
              Water vapor cannot turn into rain on its own; it needs a surface to cling to. Microscopic floating matter in the atmosphere—like salt crystals and dust grains—provides the exact surface features needed for water to condense. Without these tiny "cloud seeds," a planet cannot form rain, rivers, or oceans.
            </p>
          </div>

          <div className="topic-section">
            <h3>3. Sheltering First Life</h3>
            <p>
              On a harsh, young planet, the macro-surface is bombarded by deadly space radiation. However, tiny microscopic features—like the porous holes inside volcanic rocks or deep sea vents—act as protective micro-habitats. These tiny spaces shield small matter (microbes), allowing life to safely begin and thrive.
            </p>
          </div>

          <blockquote>
            <strong>In one frame:</strong> You cannot have a habitable world without oceans and life, and you cannot have oceans and life without the unique chemistry of small matter and its surface features.
          </blockquote>

          <button className="back-button" onClick={() => setActiveView("dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Default Dashboard Grid View
  return (
    <div
      className="planetary-container"
      style={{ backgroundImage: `url(${bgImage})` }} // Uses mod1.png as background
    >
      <h1 className="title">🪐 Planetary Worlds</h1>

      <div className="button-grid">
        <button onClick={() => setActiveView("planet-formation")}>
          1. Planet Formation
        </button>
        <button onClick={() => setActiveView("types-of-planets")}>
          2. Types of Planets
        </button>
        <button onClick={() => setActiveView("atmospheres-weather")}>
          3. Atmospheres & Weather
        </button>
        <button onClick={() => setActiveView("surface-features")}>
          4. Surface Features
        </button>
        <button onClick={() => setActiveView("habitable-worlds")}>
          5. Habitable Worlds
        </button>
      </div>
    </div>
  );
}

export default PlanetaryWorlds;