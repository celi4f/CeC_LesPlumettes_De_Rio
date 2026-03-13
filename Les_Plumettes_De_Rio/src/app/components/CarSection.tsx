import image_3372eae5d3319121c4317a972e12f7ddadc17ca2 from 'figma:asset/3372eae5d3319121c4317a972e12f7ddadc17ca2.png'
import { Zap, Wind, Gauge, Battery } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CarSection() {
  const specs = [
    {
      icon: Zap,
      label: "Moteur électrique",
      value: "Haute performance"
    },
    {
      icon: Wind,
      label: "Conception",
      value: "SolidWorks"
    },
    {
      icon: Gauge,
      label: "Vitesse",
      value: "Records battus"
    },
    {
      icon: Battery,
      label: "Innovation",
      value: "Arduino"
    }
  ];

  return (
    <section id="voiture" className="py-20 bg-gradient-to-br from-red-50 to-rose-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            Notre <span className="text-red-600">Voiture</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Un concentré de technologie et d'innovation au coeur du carnaval de Rio
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl text-gray-900 mb-6">Design & Performance</h3>
            <p className="text-gray-600 mb-6">
              Notre voiture miniature est le résultat de mois de conception et d'optimisation. Chaque élément a été pensé pour combiner design et impact environnemental minimal.
            </p>
            <p className="text-gray-600 mb-8">
              De la forme à la sélection des matériaux, en passant par l'optimisation du moteur électrique, tout a été conçu dans une démarche éco-responsable.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {specs.map((spec, index) => (
                <div key={index} className="bg-white p-4 rounded-xl shadow-sm">
                  <spec.icon className="w-6 h-6 text-red-600 mb-2" />
                  <div className="text-sm text-gray-500">{spec.label}</div>
                  <div className="text-gray-900">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 relative">
            <div className="absolute inset-0 bg-red-400 rounded-3xl blur-3xl opacity-20 -z-10" />
            <ImageWithFallback 
              src={image_3372eae5d3319121c4317a972e12f7ddadc17ca2}
              alt="Notre voiture écologique" 
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
          <h3 className="text-3xl text-gray-900 mb-8 text-center">Caractéristiques Techniques</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-red-600 mb-4">Matériaux</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Châssis en bois</li>
                <li>• Coque en papier maché</li>
                <li>• Présentoire en carton</li>
                <li>• Essieu en metal</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-red-600 mb-4">Performance</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Accélération optimisée</li>
                <li>• Aérodynamisme perfectionné</li>
                <li>• Poids minimal</li>
                <li>• Stabilité maximale</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-red-600 mb-4">Innovation</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Moteur électrique optimisé</li>
                <li>• Système de freinage intelligent</li>
                <li>• Capteur de vitesse par lumière</li>
                <li>• Servos moteurs pour des phares escamotables</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}