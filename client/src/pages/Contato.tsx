import { Mail, MapPin, Phone, MessageCircle, Calendar } from "lucide-react";
import { useState } from "react";
import PreContactForm from "@/components/PreContactForm";
import { generateWhatsAppURL } from "@/lib/whatsapp";

export default function Contato() {
  const [showWhatsAppForm, setShowWhatsAppForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleWhatsAppFormSubmit = (data: { name: string; phone: string; email: string }) => {
    setIsSubmitting(true);
    const whatsappURL = generateWhatsAppURL("11976628211", data.name, data.email, data.phone);
    setTimeout(() => {
      window.open(whatsappURL, "_blank");
      setIsSubmitting(false);
      setShowWhatsAppForm(false);
    }, 500);
  };

  return (
    <div className="pt-20 pb-32">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-4 block">Fale Conosco</span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-8">
              VAMOS CONSTRUIR <br/> SUA <span className="text-neutral-400">AUTORIDADE</span>?
            </h1>
            <p className="text-xl text-neutral-600 font-light mb-12 leading-relaxed">
              Agende uma reunião para um diagnóstico de mídia gratuito e personalizado. 
              Entenda como podemos transformar sua expertise em notícia.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <Phone className="w-6 h-6 mr-6 mt-1" />
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-widest mb-1">Telefone</h3>
                  <a href="tel:11976628211" className="text-neutral-600 text-lg hover:text-black transition-colors">
                    (11) 97662-8211
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-6 h-6 mr-6 mt-1" />
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-widest mb-1">E-mail</h3>
                  <a href="mailto:rennanmetsi@pautamedica.com.br" className="text-neutral-600 text-lg hover:text-black transition-colors">
                    rennanmetsi@pautamedica.com.br
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="w-6 h-6 mr-6 mt-1" />
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-widest mb-1">Endereço</h3>
                  <p className="text-neutral-600 text-lg">
                    São Paulo - SP
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-neutral-50 p-10 md:p-16 border border-neutral-200">
            {!showWhatsAppForm ? (
              <>
                <h2 className="text-2xl font-bold mb-8">Como podemos ajudar?</h2>
                <div className="space-y-4">
                  <button
                    onClick={() => setShowWhatsAppForm(true)}
                    className="w-full flex items-center justify-center gap-3 bg-green-500 text-white font-bold uppercase tracking-widest py-4 hover:bg-green-600 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Fale Conosco via WhatsApp
                  </button>

                  <a
                    href="https://calendly.com/rennanmetsi-pautamedica/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-black text-white font-bold uppercase tracking-widest py-4 hover:bg-neutral-800 transition-colors"
                  >
                    <Calendar className="w-5 h-5" />
                    Agendar Reunião
                  </a>

                  <a
                    href="mailto:rennanmetsi@pautamedica.com.br"
                    className="w-full flex items-center justify-center gap-3 bg-neutral-200 text-black font-bold uppercase tracking-widest py-4 hover:bg-neutral-300 transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    Enviar E-mail
                  </a>
                </div>

                <div className="mt-8 pt-8 border-t border-neutral-300">
                  <p className="text-sm text-neutral-600 text-center">
                    Responderemos em até 24 horas durante dias úteis.
                  </p>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowWhatsAppForm(false)}
                  className="text-sm text-neutral-600 hover:text-black mb-6 transition-colors"
                >
                  ← Voltar
                </button>
                <h2 className="text-2xl font-bold mb-8">Seus Dados</h2>
                <PreContactForm onSubmit={handleWhatsAppFormSubmit} isLoading={isSubmitting} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
