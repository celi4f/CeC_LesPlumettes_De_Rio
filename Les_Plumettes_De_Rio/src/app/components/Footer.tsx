import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold"></span>
            </div>
            <p className="text-gray-400">
              Un projet étudiant nous apprenant l'ingenierie et le design.
            </p>
          </div>

          <div>
            <h3 className="text-lg mb-4">Navigation</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-red-400 transition-colors">Accueil</Link></li>
              <li><Link to="/projet" className="hover:text-red-400 transition-colors">Notre Projet</Link></li>
              <li><Link to="/voiture" className="hover:text-red-400 transition-colors">La Voiture</Link></li>
              <li><Link to="/fabrication" className="hover:text-red-400 transition-colors">Fabrication</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Le Projet</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/projet-final" className="hover:text-red-400 transition-colors">Projet Final</Link></li>
              <li><Link to="/ecologie" className="hover:text-red-400 transition-colors">Écologie</Link></li>
              <li><Link to="/equipe" className="hover:text-red-400 transition-colors">L'Équipe</Link></li>
              <li><Link to="/contact" className="hover:text-red-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4">Concours</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="https://course-en-cours.com/" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">Course en Cours</a></li>
              <li><a href="https://course-en-cours.com/ressources-utiles/" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">Règlement</a></li>
              <li><a href="https://course-en-cours.com/participer/le-calendrier/" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">Calendrier</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors">Résultats</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 Les Plumettes de Rio. Tous droits réservés.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
