import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi de formulaire
    alert("Merci pour votre message ! Nous vous répondrons bientôt.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-pink-400 to-rose-400 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Contactez-nous
          </h2>
          <p className="text-xl text-pink-50 max-w-2xl mx-auto">
            Une question ? Un partenariat ? N'hésitez pas à nous contacter !
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl mb-6">Informations de contact</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-pink-50">Email</div>
                    <div>lesplumettesderio@gmail.com</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-pink-50">Adresse</div>
                    <div>Lycée Blaise Pascal<br />68000 Colmar, France</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl mb-4">Suivez notre aventure</h4>
              <p className="text-pink-50 mb-4">
                Restez informés de nos progrès et de nos participations aux compétitions !
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://www.facebook.com/profile.php?id=61585565423131" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-pink-600 px-4 py-2 rounded-lg hover:bg-pink-50 transition-colors"
                >
                  Facebook
                </a>
                <a 
                  href="https://www.instagram.com/les_plumettes_de_rio?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-pink-600 px-4 py-2 rounded-lg hover:bg-pink-50 transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}