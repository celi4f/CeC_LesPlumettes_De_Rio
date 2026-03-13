import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Projet } from "./pages/Projet";
import { Voiture } from "./pages/Voiture";
import { Equipe } from "./pages/Equipe";
import { Contact } from "./pages/Contact";
import { Fabrication } from "./pages/Fabrication";
import { Ecologie } from "./pages/Ecologie";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projet" element={<Projet />} />
            <Route path="/voiture" element={<Voiture />} />
            <Route path="/equipe" element={<Equipe />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/fabrication" element={<Fabrication />} />
            <Route path="/ecologie" element={<Ecologie />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}