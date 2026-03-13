import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-bold italic text-[#0f0362] text-[24px]">Les Plumettes de Rio</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-6">
            <li>
              <Link 
                to="/" 
                className={`transition-colors ${isActive('/') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Accueil
              </Link>
            </li>
            <li>
              <Link 
                to="/projet" 
                className={`transition-colors ${isActive('/projet') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Notre Projet
              </Link>
            </li>
            <li>
              <Link 
                to="/voiture" 
                className={`transition-colors ${isActive('/voiture') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                La Voiture
              </Link>
            </li>
            <li>
              <Link 
                to="/fabrication" 
                className={`transition-colors ${isActive('/fabrication') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Fabrication
              </Link>
            </li>
            <li>
              <Link 
                to="/ecologie" 
                className={`transition-colors ${isActive('/ecologie') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Écologie
              </Link>
            </li>
            <li>
              <Link 
                to="/equipe" 
                className={`transition-colors ${isActive('/equipe') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                L'Équipe
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className="bg-pink-600 text-white px-6 py-2 rounded-full hover:bg-pink-700 transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <ul className="md:hidden mt-4 space-y-4 pb-4">
            <li>
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`block transition-colors ${isActive('/') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Accueil
              </Link>
            </li>
            <li>
              <Link 
                to="/projet" 
                onClick={() => setIsMenuOpen(false)}
                className={`block transition-colors ${isActive('/projet') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Notre Projet
              </Link>
            </li>
            <li>
              <Link 
                to="/voiture" 
                onClick={() => setIsMenuOpen(false)}
                className={`block transition-colors ${isActive('/voiture') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                La Voiture
              </Link>
            </li>
            <li>
              <Link 
                to="/fabrication" 
                onClick={() => setIsMenuOpen(false)}
                className={`block transition-colors ${isActive('/fabrication') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Fabrication
              </Link>
            </li>
            <li>
              <Link 
                to="/ecologie" 
                onClick={() => setIsMenuOpen(false)}
                className={`block transition-colors ${isActive('/ecologie') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                Écologie
              </Link>
            </li>
            <li>
              <Link 
                to="/equipe" 
                onClick={() => setIsMenuOpen(false)}
                className={`block transition-colors ${isActive('/equipe') ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}
              >
                L'Équipe
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                onClick={() => setIsMenuOpen(false)}
                className="bg-pink-600 text-white px-6 py-2 rounded-full hover:bg-pink-700 transition-colors inline-block"
              >
                Contact
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}