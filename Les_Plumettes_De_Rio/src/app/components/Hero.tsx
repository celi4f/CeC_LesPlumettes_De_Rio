import image_72e83fbe394cb89c1d8d73bc176ad33f37152fe7 from 'figma:asset/72e83fbe394cb89c1d8d73bc176ad33f37152fe7.png'
import { ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section id="accueil" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-violet-100 to-purple-200 -z-10" />
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Concours Course en Cours 2026
            </div>
            <h1 className="text-5xl md:text-6xl font-[Alfa_Slab_One] text-gray-900">
              Les Plumettes de Rio
            </h1>
            <p className="text-xl text-gray-800">
              Découvrez notre projet innovant : une voiture conçue par des étudiants sur le thème de Rio.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/projet" className="bg-purple-600 text-white px-8 py-3 rounded-full hover:bg-purple-700 transition-colors font-semibold">
                Découvrir le projet
              </Link>
              <Link to="/equipe" className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-full hover:bg-purple-50 transition-colors font-semibold">
                Notre équipe
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-purple-400 rounded-3xl blur-3xl opacity-30 -z-10" />
            <ImageWithFallback 
              src={image_72e83fbe394cb89c1d8d73bc176ad33f37152fe7}
              alt="Voiture" 
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>

      <Link to="/projet" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-purple-600" />
      </Link>
    </section>
  );
}