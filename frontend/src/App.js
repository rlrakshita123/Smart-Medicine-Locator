import { Routes, Route } from "react-router-dom";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
import Home from "./pages/Home";
import Feature1Search from "./pages/Feature1Search";
import Feature3Alternatives from "./pages/Feature3Alternatives";
import About from "./pages/About";
import FeatureInteractionChecker from "./pages/FeatureInteractionChecker";


function App() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Feature1Search />} />
          <Route
            path="/features/alternatives"
            element={<Feature3Alternatives />}
          />
          <Route path="/about" element={<About />} />

          <Route
            path="/features/interactions"
            element={<FeatureInteractionChecker />}
          />

        </Routes>
        
      </main>

      <Footer />
    </>
  );
}

export default App;
