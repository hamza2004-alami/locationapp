import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import AppareilsPage from "./pages/AppareilsPage";
import ContratsPage from "./pages/ContratsPage";
import RubriquesPage from "./pages/RubriquesPage";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/appareils" element={<AppareilsPage />} />
        <Route path="/contrats" element={<ContratsPage />} />
        <Route path="/rubriques" element={<RubriquesPage />} />
      </Routes>
    </div>
  );
}

export default App;
