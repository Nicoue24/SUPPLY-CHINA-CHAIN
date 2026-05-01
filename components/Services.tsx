
import React from 'react';

const serviceList = [
  {
    title: "Sourcing Stratégique",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M10 7v6m-3-3h6" />
      </svg>
    ),
    desc: "Identification et audit rigoureux des meilleurs fabricants chinois adaptés aux exigences européennes."
  },
  {
    title: "Contrôle & Validation",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    desc: "Contrôle et validation terrain systématiques. Nous sommes vos yeux en usine pour garantir la conformité."
  },
  {
    title: "Supervision Flux",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    desc: "Gestion des situations critiques et sécurisation des flux. Un relais décisionnel permanent en Chine."
  },
  {
    title: "Logistique DDP",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    desc: "Coordination de productions complexes et livraison directe, taxes et douanes incluses."
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-fluid bg-[#020204] relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-7xl relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-[#e0f83e] font-medium mb-4 uppercase tracking-[0.4em] text-[10px] opacity-80 brand-font">Solutions Globales</p>
          <h2 className="fluid-h2 font-light text-white brand-font">Expertise de Bout en Bout</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {serviceList.map((s, idx) => (
            <div key={idx} className="glass-card p-8 md:p-10 rounded-[2.5rem] flex flex-col h-full group">
              <div className="bg-white/5 group-hover:bg-[#e0f83e] w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 transform group-hover:rotate-6">
                <div className="text-[#e0f83e] group-hover:text-black transition-colors duration-500">
                  {s.icon}
                </div>
              </div>
              
              <h3 className="text-lg md:text-xl font-light mb-4 text-white group-hover:text-[#e0f83e] transition-colors brand-font">
                {s.title}
              </h3>
              
              <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors font-normal">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
