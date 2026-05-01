
import React from 'react';

const partners = [
  { 
    name: "Alibaba Group", 
    src: "https://raw.githubusercontent.com/Nicoue24/CHINAPRO/main/images/alibaba-group-horizontal-logosvg.svg",
    desc: "Sourcing direct & plateformes de gros",
    role: "Leadership mondial du Sourcing B2B et de la mise en relation fournisseurs stratégiques en Asie."
  },
  { 
    name: "Factory Direct", 
    src: "https://raw.githubusercontent.com/Nicoue24/CHINAPRO/main/images/factory%20direct",
    desc: "Sourcing direct sans intermédiaire",
    role: "Accès privilégié aux chaînes de production pour une réduction drastique des coûts d'achat et un contrôle total."
  },
  { 
    name: "DHL Express", 
    src: "https://raw.githubusercontent.com/Nicoue24/CHINAPRO/main/images/DHL%20logo%20svg.svg",
    desc: "Expertise logistique & douane mondiale",
    role: "Gestion complète des formalités douanières et logistique cross-border pour vos flux critiques."
  },
  { 
    name: "Maersk Line", 
    src: "https://raw.githubusercontent.com/Nicoue24/CHINAPRO/main/images/maersk-group-logosvg.svg",
    desc: "Leader mondial du fret maritime",
    role: "Optimisation du transport maritime mondial et orchestration complète de la supply chain."
  }
];

const Partners: React.FC = () => {
  return (
    <section id="partners" className="bg-[#000000] py-16 md:py-24 overflow-hidden relative border-t border-white/5">
      <div className="container mx-auto px-6 mb-8 md:mb-16 text-center">
        <h3 className="text-[#e0f83e] text-[10px] md:text-[12px] font-medium uppercase tracking-[0.4em] mb-4 brand-font">Écosystème Logistique</h3>
        <h2 className="fluid-h2 font-light text-white brand-font">Partenaires Stratégiques</h2>
      </div>

      <div className="relative flex overflow-x-hidden border-y border-white/5 py-8 md:py-12 bg-white/[0.02]">
        <div className="flex animate-marquee whitespace-nowrap items-center will-change-transform">
          {[...partners, ...partners, ...partners].map((partner, idx) => (
            <div key={`m1-${idx}`} className="mx-10 md:mx-24 flex items-center justify-center">
              <img 
                src={partner.src} 
                alt={partner.name} 
                className="h-8 md:h-14 w-auto object-contain brightness-0 invert opacity-60 hover:opacity-100 transition-all duration-500"
              />
            </div>
          ))}
        </div>
        <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap items-center py-8 md:py-12 will-change-transform">
          {[...partners, ...partners, ...partners].map((partner, idx) => (
            <div key={`m2-${idx}`} className="mx-10 md:mx-24 flex items-center justify-center">
              <img 
                src={partner.src} 
                alt={partner.name} 
                className="h-8 md:h-14 w-auto object-contain brightness-0 invert opacity-60 hover:opacity-100 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="container mx-auto px-6 lg:px-16 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {partners.map((partner, idx) => (
              <div 
                key={idx} 
                className="group relative bg-white/[0.05] border border-white/15 p-8 md:p-10 rounded-[2rem] hover:border-[#e0f83e]/60 transition-all duration-700 flex flex-col h-full hover:bg-white/[0.08] shadow-2xl animate-fadeIn"
              >
                <div className="bg-white w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center p-4 md:p-5 shadow-2xl mb-8 md:mb-10 group-hover:-translate-y-2 transition-transform">
                  <img src={partner.src} alt={partner.name} className="max-w-full max-h-full object-contain" />
                </div>

                <h4 className="text-white font-light text-xl md:text-2xl mb-3 md:mb-4 brand-font">
                  {partner.name}
                </h4>
                
                <p className="text-[#e0f83e] text-[10px] md:text-[11px] font-medium uppercase tracking-[0.15em] mb-5 md:mb-6 leading-relaxed">
                  {partner.desc}
                </p>
                
                <p className="text-white/85 text-sm md:text-base leading-relaxed font-normal">
                  {partner.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-100%); } }
        @keyframes marquee2 { 0% { transform: translateX(100%); } 100% { transform: translateX(0%); } }
        .animate-marquee { animation: marquee 50s linear infinite; }
        .animate-marquee2 { animation: marquee2 50s linear infinite; }
      `}</style>
    </section>
  );
};

export default Partners;
