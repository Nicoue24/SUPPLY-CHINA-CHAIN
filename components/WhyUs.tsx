
import React from 'react';

const reasons = [
  {
    title: "Accès Direct Usines",
    desc: "Suppression totale des intermédiaires. Nous négocions directement avec les propriétaires d'usines pour sécuriser les meilleurs tarifs.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  },
  {
    title: "Validation Terrain",
    desc: "Chaque produit est validé selon vos standards stricts. Nous sommes votre relais de confiance pour un contrôle sans concession.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  },
  {
    title: "Sérénité Opérationnelle",
    desc: "Gestion des imprévus et supervision des flux. Recevez vos marchandises en toute confiance, nous gérons la complexité sur place.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
  }
];

const WhyUs: React.FC = () => {
  return (
    <section className="py-24 md:py-40 bg-white/[0.01] relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-7xl">
        <div className="text-center mb-20 md:mb-32">
          <p className="text-[#e0f83e] font-bold mb-4 uppercase tracking-[0.5em] text-[10px] md:text-[11px] opacity-80 brand-font">L'EXCELLENCE OPÉRATIONNELLE</p>
          <h2 className="fluid-h2 font-bold max-w-4xl mx-auto leading-tight text-white brand-font">
            Pourquoi sécuriser vos productions avec <span className="text-[#e0f83e]">ChinaPro Supply</span> ?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {reasons.map((r, i) => (
            <div key={i} className="bg-white/[0.03] backdrop-blur-md p-10 md:p-16 rounded-[3rem] border border-white/5 flex flex-col items-center text-center hover:border-[#e0f83e]/40 transition-all duration-700 group shadow-2xl">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-[#e0f83e]/5 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-[#e0f83e] transition-all duration-500 transform group-hover:-rotate-6">
                <svg className="w-10 h-10 md:w-12 md:h-12 text-[#e0f83e] group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {r.icon}
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-6 group-hover:text-[#e0f83e] transition-colors tracking-tight leading-tight brand-font text-white">{r.title}</h3>
              <p className="text-white/50 text-base md:text-lg leading-relaxed font-normal group-hover:text-white/80 transition-colors">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
