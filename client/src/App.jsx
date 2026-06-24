import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import PlanetaryWorlds from "./pages/PlanetaryWorlds";
import MoonsSatellites from "./pages/MoonsSatellites";
import StellarEvolution from "./pages/StellarEvolution";
import GalacticStructures from "./pages/GalacticStructures";
import BlackHoleLab from "./pages/BlackHoleLab";
import CosmicOrigins from "./pages/CosmicOrigins";
import NebulaForge from "./pages/NebulaForge";
import NebularChartPage from "./pages/NebularChartPage";
import ChartResultPage from "./pages/ChartResultPage";
import SpaceMissions from "./pages/SpaceMissions";
import LegendsOfSpace from "./pages/LegendsOfSpace";
import DeepSpaceMysteries from "./pages/DeepSpaceMysteries";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ModulePage from "./pages/ModulePage";
function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/signup" element={<Signup/>}/>
<Route path="/modules" element={<ModulePage />} />
<Route path="/planetary-worlds" element={<PlanetaryWorlds />} />
<Route path="/moons-satellites" element={<MoonsSatellites />} />
<Route path="/stellar-evolution" element={<StellarEvolution />} />
<Route
  path="/galactic-structures"
  element={<GalacticStructures />}
/>
<Route path="/nebula-forge" element={<NebulaForge />} />
<Route path="/nebular-chart" element={<NebularChartPage />} />
<Route path="/chart" element={<ChartResultPage />} />
<Route path="/black-hole-lab" element={<BlackHoleLab />} />
<Route path="/cosmic-origins" element={<CosmicOrigins />} />
<Route path="/space-missions" element={<SpaceMissions />} />
<Route path="/legends-of-space" element={<LegendsOfSpace />} />
<Route path="/deep-space-mysteries" element={<DeepSpaceMysteries />} />  

</Routes>

</BrowserRouter>

);

}

export default App;