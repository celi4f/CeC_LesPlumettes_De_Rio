import { Leaf, Target, Users, Award } from "lucide-react";

export function ProjectSection() {
  const features = [
    {
      icon: Leaf,
      title: "Écologie",
      description: "Une voiture conçue avec des matériaux durables et des objets recyclés."
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Des solutions techniques innovantes pour maximiser l'esthétique."
    },
    {
      icon: Users,
      title: "Travail d'équipe",
      description: "Un projet collaboratif qui unit nos compétences et notre créativité."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Une conception de qualité professionnelle pour se démarquer au concours Course en Cours."
    }
  ];

  return (
    <section id="projet" className="py-20 bg-gradient-to-br from-red-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            Notre <span className="text-red-600">Projet</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Un projet scolaire ambitieux qui allie performance automobile et respect de l'environnement
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-orange-500 rounded-full flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-red-600 to-yellow-500 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl mb-4">Le Concours Course en Cours</h3>
              <p className="text-red-50 mb-6">
                Course en Cours est un dispositif pédagogique original qui encourage les jeunes à s'investir dans un projet scientifique et technologique. Durant une année scolaire, une équipe de 4 à 6 collégiens ou lycéens imagine, conçoit et fabrique une mini voiture de course propulsée par un moteur électrique.
              </p>
              <p className="text-red-50">
                Notre équipe relève ce défi avec une approche résolument écologique, prouvant que design et respect de l'environnement ne sont pas incompatibles.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">100%</div>
                <div className="text-red-50">Électrique</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">6</div>
                <div className="text-red-50">Membres</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">1</div>
                <div className="text-red-50">Année</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">+1000</div>
                <div className="text-red-50">Idées</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}