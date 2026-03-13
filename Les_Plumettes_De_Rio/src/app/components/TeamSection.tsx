import image_759e640296b601afd336215426d83499c80b6f4e from 'figma:asset/759e640296b601afd336215426d83499c80b6f4e.png'
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function TeamSection() {
  const roles = [
    {
      title: "Elias - Ingénieur numérique",
      description: "Mise en marche de l'innovation electronique, responsable du codage"
    },
    {
      title: "Célia - Ingénieure conception",
      description: "Modélisation 3D"
    },
    {
      title: "Lysandre - Designer",
      description: "Design de la voiture et du stand"
    },
    {
      title: "Lauryline - Ingénieure fabrication",
      description: "Sélection des matériaux et du procédé de réalisation"
    },
    {
      title: "Estelle - Cheffe de projet",
      description: "Coordination de l'équipe et gestion du projet"
    },
    {
      title: "Sofia - Communication",
      description: "Promotion du projet et relations publiques"
    },
  ];

  return (
    <section id="équipe" className="py-20 bg-gradient-to-br from-blue-50 to-sky-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            Notre <span className="text-blue-600">Équipe</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une équipe de passionnés unis par un objectif commun : créer la voiture écologique de demain
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-400 rounded-3xl blur-3xl opacity-20 -z-10" />
            <ImageWithFallback 
              src={image_759e640296b601afd336215426d83499c80b6f4e}
              alt="Notre équipe au travail" 
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>

          <div>
            <h3 className="text-3xl text-gray-900 mb-6">Une collaboration réussie</h3>
            <p className="text-gray-600 mb-6">
              Notre équipe est composée de six élèves motivés, chacun apportant ses compétences uniques au projet. De la conception à la réalisation, nous travaillons ensemble pour transformer notre vision en réalité.
            </p>
            <p className="text-gray-600 mb-8">
              Cette expérience nous permet de développer des compétences techniques, de gestion de projet et de travail en équipe, tout en contribuant à un avenir plus durable.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h4 className="text-blue-600 mb-4">Nos valeurs</h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gradient-to-r from-blue-100 to-sky-100 text-blue-700 px-4 py-2 rounded-full text-sm">Innovation</span>
                <span className="bg-gradient-to-r from-blue-100 to-sky-100 text-blue-700 px-4 py-2 rounded-full text-sm">Écologie</span>
                <span className="bg-gradient-to-r from-blue-100 to-sky-100 text-blue-700 px-4 py-2 rounded-full text-sm">Collaboration</span>
                <span className="bg-gradient-to-r from-blue-100 to-sky-100 text-blue-700 px-4 py-2 rounded-full text-sm">Excellence</span>
                <span className="bg-gradient-to-r from-blue-100 to-sky-100 text-blue-700 px-4 py-2 rounded-full text-sm">Passion</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <div key={index} className="bg-white p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-sky-500 rounded-full flex items-center justify-center text-white text-xl mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl text-gray-900 mb-2">{role.title}</h3>
              <p className="text-gray-600">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}