
import React, { useState } from 'react';

const faqData = [
  { 
    q: "Qu’est-ce que ChinaPro Supply ?", 
    a: "Nous sommes un service d'import-export spécialisé dans le sourcing stratégique, le contrôle qualité et la logistique internationale entre la Chine et l'Europe. Nous agissons comme votre bureau d'achat local pour sécuriser vos approvisionnements." 
  },
  { 
    q: "Quels sont les délais moyens ?", 
    a: "Les délais varient selon le mode de transport : 7 à 12 jours en fret aérien express, et 30 à 45 jours en fret maritime. Nous optimisons chaque étape pour réduire les temps d'attente." 
  },
  { 
    q: "Gérez-vous les formalités douanières ?", 
    a: "Oui, nous offrons un service DDP (Delivered Duty Paid). Nous nous occupons de l'ensemble des formalités administratives, des taxes et des droits de douane pour une livraison clé en main." 
  },
  { 
    q: "Quels types de produits sourcez-vous ?", 
    a: "Nous sommes spécialisés dans le matériel professionnel, l'ameublement, les matériaux de construction et les équipements industriels, mais notre réseau nous permet de répondre à presque toutes les demandes professionnelles." 
  }
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-32 lg:py-40 bg-black">
      <div className="container mx-auto px-6 sm:px-10 max-w-4xl">
        <div className="text-center md:text-left mb-16 md:mb-20">
          <p className="text-[#e0f83e] font-black mb-4 uppercase tracking-[0.4em] text-[10px] md:text-[11px] opacity-80 text-center md:text-left">QUESTIONS FRÉQUENTES</p>
          <h2 className="fluid-h2 font-bold text-center md:text-left">FAQ</h2>
        </div>
        
        <div className="space-y-4">
          {faqData.map((item, idx) => (
            <div key={idx} className="glass-card rounded-[1.5rem] border border-white/5 overflow-hidden transition-all duration-300">
              <button 
                className="w-full p-6 md:p-8 text-left flex justify-between items-center group focus:outline-none"
                onClick={() => setOpen(open === idx ? null : idx)}
              >
                <span className={`font-bold text-lg md:text-xl transition-colors ${open === idx ? 'text-[#e0f83e]' : 'text-white/80 group-hover:text-white'}`}>
                  {item.q}
                </span>
                <div className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${open === idx ? 'bg-[#e0f83e] border-[#e0f83e] rotate-180' : 'group-hover:border-white/30'}`}>
                  <svg className={`w-4 h-4 transition-colors ${open === idx ? 'text-black' : 'text-white/40'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              <div 
                className={`px-6 md:px-8 transition-all duration-300 ease-in-out ${open === idx ? 'max-h-[300px] pb-8 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-white/40 text-base md:text-lg leading-relaxed font-light border-t border-white/5 pt-6">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
