import { Hammer, Wrench, Cog, Paintbrush, Package, CheckCircle } from "lucide-react";

export function Fabrication() {
  const etapes = [
    {
      icon: Package,
      titre: "1. Sélection des matériaux",
      description: "Choix des matériaux durables et recyclés pour minimiser l'impact environnemental.",
      details: ["Bois pour le châssis", "Papier mâché pour la coque", "Carton pour le présentoir", "Métal pour l'essieu"]
    },
    {
      icon: Cog,
      titre: "2. Coque",
      description: "Modélisation complète sur SolidWorks pour optimiser l'aérodynamisme.",
      details: ["Papier mâché", "Couche d'enduit de lissage", "Ponçage", "Tests physiques"]
    },
    {
      icon: Hammer,
      titre: "3. Fabrication du châssis",
      description: "Construction de la structure portante de la voiture.",
      details: ["Découpe précise du bois", "Assemblage robuste", "Vérification des dimensions", "Test de solidité"]
    },
    {
      icon: Wrench,
      titre: "4. Assemblage électronique",
      description: "Intégration du moteur électrique et des systèmes Arduino.",
      details: ["Installation du moteur", "Programmation Arduino", "Capteurs de vitesse", "Servos moteurs pour phares"]
    },
    {
      icon: Paintbrush,
      titre: "5. Finitions",
      description: "Décoration aux couleurs du carnaval de Rio.",
      details: ["Peinture colorée", "Plumes à l'arrière", "Éléments décoratifs", "Logo de l'équipe"]
    },
    {
      icon: CheckCircle,
      titre: "6. Tests et ajustements",
      description: "Phase de tests pour garantir les performances optimales.",
      details: ["Tests de vitesse", "Vérification freinage", "Ajustements finaux", "Validation finale"]
    }
  ];

  const outils = [
    "SolidWorks (conception 3D)",
    "Arduino IDE (programmation)",
    "Outils de découpe bois(chassis)",
    "Papier maché (coque)"
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl text-gray-900 mb-4">
              <span className="text-orange-600">Fabrication</span> de notre voiture
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez les étapes de création de notre voiture écologique, de la conception à la réalisation
            </p>
          </div>

          {/* Processus de fabrication */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {etapes.map((etape, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-600 to-amber-500 rounded-full flex items-center justify-center mb-4">
                  <etape.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl text-gray-900 mb-3">{etape.titre}</h3>
                <p className="text-gray-600 mb-4">{etape.description}</p>
                <ul className="space-y-2">
                  {etape.details.map((detail, idx) => (
                    <li key={idx} className="text-sm text-gray-500 flex items-start gap-2">
                      <span className="text-orange-600 mt-1">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Outils et technologies */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
            <h2 className="text-3xl text-gray-900 mb-8 text-center">Outils & Technologies utilisés</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {outils.map((outil, index) => (
                <div key={index} className="bg-gradient-to-br from-orange-50 to-amber-100 p-4 rounded-xl border-2 border-orange-200">
                  <p className="text-gray-900">{outil}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
         </div>
      </section>
    </div>
  );
}