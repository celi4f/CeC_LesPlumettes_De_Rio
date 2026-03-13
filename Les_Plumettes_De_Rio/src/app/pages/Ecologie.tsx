import { Leaf, Recycle, TreePine, Lightbulb, Heart, Globe } from "lucide-react";

export function Ecologie() {
  const engagements = [
    {
      icon: Recycle,
      titre: "Matériaux recyclés",
      description: "Utilisation maximale de matériaux recyclés et récupérés",
      exemples: ["Papier mâché recyclé", "Carton de récupération", "récupération de banderoles d'entreprise "]
    },
    {
      icon: Leaf,
      titre: "Motorisation électrique",
      description: "Un moteur 100% électrique sans émissions",
      exemples: ["moteur fournit", "Faible consommation énergétique", "Batterie rechargeable"]
    },
    {
      icon: TreePine,
      titre: "Processus éco-responsable",
      description: "Une fabrication respectueuse de l'environnement",
      exemples: ["Minimisation des déchets", "Réutilisation des chutes", "Peintures écologiques"]
    },
    {
      icon: Lightbulb,
      titre: "Innovation durable",
      description: "Des solutions techniques respectueuses",
      exemples: ["Composants réutilisables", "Design modulaire", "Longévité optimisée"]
    }
  ];

  const impacts = [
    {
      titre: "Réduction des déchets",
      valeur: "90%",
      description: "de matériaux recyclés et réutilisés"
    },
    {
      titre: "Émissions",
      valeur: "0g",
      description: "de CO2 émis lors de l'utilisation"
    },
    {
      titre: "Durabilité",
      valeur: "100%",
      description: "des composants réutilisables ou réutilisés"
    }
  ];

  const actions = [
    "Partenariat avec des entreprises éco-responsables",
    "Documentation de nos pratiques écologiques",
    "Réduction de notre empreinte carbone",
    "appui de matériaux en carton et en papier"
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-6 py-3 rounded-full text-sm mb-6">
              <Leaf className="w-5 h-5" />
              <span>Engagement écologique</span>
            </div>
            <h1 className="text-4xl md:text-6xl text-gray-900 mb-6">
              Notre démarche <span className="text-green-600">Écologique</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              L'écologie au cœur de notre projet : conception, fabrication et course, chaque étape respecte l'environnement
            </p>
          </div>

          {/* Impacts */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {impacts.map((impact, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="text-5xl font-bold text-green-600 mb-2">{impact.valeur}</div>
                <h3 className="text-xl text-gray-900 mb-2">{impact.titre}</h3>
                <p className="text-gray-600">{impact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl text-gray-900 mb-12 text-center">
            Nos <span className="text-green-600">Engagements</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {engagements.map((engagement, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-2xl">
                <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <engagement.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl text-gray-900 mb-3">{engagement.titre}</h3>
                <p className="text-gray-600 mb-4">{engagement.description}</p>
                <ul className="space-y-2">
                  {engagement.exemples.map((exemple, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>{exemple}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Cycle de vie */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-3xl p-8 md:p-12 text-white">
            <h2 className="text-3xl mb-8 text-center">Cycle de vie écologique</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌱</span>
                </div>
                <h4 className="text-xl mb-2">Conception</h4>
                <p className="text-green-50 text-sm">Design éco-responsable dès le départ</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">♻️</span>
                </div>
                <h4 className="text-xl mb-2">Fabrication</h4>
                <p className="text-green-50 text-sm">Matériaux recyclés et processus durables</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⚡</span>
                </div>
                <h4 className="text-xl mb-2">Utilisation</h4>
                <p className="text-green-50 text-sm">Zéro émission grâce au moteur électrique</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🔄</span>
                </div>
                <h4 className="text-xl mb-2">Recyclage</h4>
                <p className="text-green-50 text-sm">Composants réutilisables et recyclables</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Actions concrètes */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Globe className="w-10 h-10 text-blue-600" />
            <h2 className="text-4xl text-gray-900">
              Actions <span className="text-blue-600">Concrètes</span>
            </h2>
          </div>
          
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Au-delà de notre voiture, nous menons des actions pour promouvoir l'écologie
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {actions.map((action, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <p className="text-gray-900">{action}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg inline-block">
              <p className="text-2xl text-gray-900 mb-4">
                "Ensemble, construisons un avenir plus <span className="text-green-600">durable</span>"
              </p>
              <p className="text-gray-600">- Les Plumettes de Rio</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
