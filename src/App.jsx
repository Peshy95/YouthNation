import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Component imports
import Home from "./Component/Home";
import Events from "./Component/Events";
import Careers from "./Component/Careers";
import Sports from "./Component/Sports";
import Skills from "./Component/Skills";
import Connect from "./Component/Connect";
import Teams from "./Component/Teams";
import Splash from "./Component/Splash"; // Splash screen import

function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <Splash onFinish={() => setShowSplash(false)} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/teams" element={<Teams />} />
      </Routes>
    </Router>
  );
}

export default App;
