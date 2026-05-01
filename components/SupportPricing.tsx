
import React, { useState } from 'react';

type Category = 'all' | 'supervision' | 'visites' | 'controle' | 'reporting';

const SupportPricing: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories = [
    { id: 'all' as Category, label: 'Tous' },
    { id: 'supervision' as Category, label: 'Supervision' },
    { id: 'visites' as Category, label: 'Visites' },
    { id: 'controle' as Category, label: 'Contrôle' },
    { id: 'reporting' as Category, label: 'Reporting' },
  ];

  const supportDetails = [
    { 
      id: 'supervision',
      t: "Supervision opérationnelle", 
      l: ["Suivi planning production hebdomadaire", "Coordination fournisseurs & sous-traitants", "Vérification avancement réel sur site", "Gestion proactive des imprévus"] 
    },
    { 
      id: 'visites',
      t: "Visites terrain programmées", 
      l: ["Visites usine régulières (1 à 2 / mois)", "Rapport détaillé après chaque passage", "Photos & vidéos HD de production", "Compte rendu stratégique d'état"] 
    },
    { 
      id: 'controle',
      t: "Contrôle & validation terrain", 
      l: ["Vérification pré-expédition (FRI)", "Contrôle global de conformité technique", "Identification et mitigation des risques", "Vérification du packaging & étiquetage"] 
    },
    { 
      id: 'reporting',
      t: "Reporting & Communication", 
      l: ["Reporting mensuel structuré", "Points de vigilance & préconisations", "Interface directe Chine ↔️ Europe", "Support continu et réactivité 24-48h"] 
    }
  ];

  const filteredDetails = activeCategory === 'all' 
    ? supportDetails 
    : supportDetails.filter(detail => detail.id === activeCategory);

  return (
    <section id="pricing" className="bg-[#020204] relative overflow-hidden scroll-mt-24">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#e0f83e]/5 blur-[150px] rounded-full pointer-events-none opacity-30"></div>

      {/* Support Details Section */}
      <div className="py-20 md:py-32 container mx-auto px-5 max-w-7xl relative z-10 border-b border-white/5">
        <div className="text-center mb-12 md:mb-20">
          <p className="text-[#e0f83e] font-bold mb-4 uppercase tracking-[0.4em] text-[10px] opacity-80 brand-font">Mode d'accompagnement</p>
          <h2 className="fluid-h2 font-bold text-white brand-font uppercase">Votre Relais Opérationnel en Détail</h2>
          <div className="h-1 w-16 md:w-20 bg-[#e0f83e] mx-auto mt-6 md:mt-8 opacity-50 mb-10"></div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 md:px-8 py-2 md:py-3 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 brand-font border outline-none active:scale-95 ${
                activeCategory === cat.id 
                  ? 'bg-[#e0f83e] text-black border-[#e0f83e] border-2 shadow-[0_0_35px_rgba(224,248,62,0.6)] scale-110 z-10' 
                  : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:border-[#e0f83e]/50 hover:text-white hover:scale-105'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:min-h-[400px]">
          {filteredDetails.map((section) => (
            <div 
              key={section.id} 
              className="glass-card p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] border-white/5 group hover:border-[#e0f83e]/20 transition-all duration-500 animate-fadeIn"
            >
              <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-10 text-[#e0f83e] brand-font uppercase tracking-tight">{section.t}</h3>
              <ul className="space-y-4 md:space-y-6">
                {section.l.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 md:gap-4 text-white/50 font-normal group-hover:text-white/70 transition-colors">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#e0f83e] shrink-0"></span>
                    <span className="text-xs md:text-base leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-20 md:py-32 bg-black/50 relative z-10">
        <div className="container mx-auto px-5 max-w-7xl">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="fluid-h2 font-bold brand-font text-center mb-4 md:mb-8 uppercase tracking-tight">
              Nos Formules d'<span className="text-[#e0f83e] font-bold">Engagement</span>
            </h2>
            <p className="text-[#e0f83e] font-bold tracking-[0.3em] uppercase text-[10px] mb-6 md:mb-8 brand-font">Sérénité Terrain en Chine</p>
            <p className="text-white/30 text-sm md:text-base max-w-2xl mx-auto font-normal px-4">
              L'accompagnement stratégique nécessite une continuité sur le terrain pour garantir des résultats impeccables.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
            {/* Standard */}
            <div className="bg-white/[0.03] p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-white/5 flex flex-col h-full hover:bg-white/[0.05] transition-all">
              <h4 className="text-white font-semibold text-xl md:text-2xl mb-2 brand-font uppercase">Standard</h4>
              <p className="text-white/30 text-[10px] mb-8 md:mb-10 font-bold uppercase tracking-widest">Supervision Essentielle</p>
              <div className="text-4xl md:text-5xl font-bold mb-8 md:mb-12 text-[#e0f83e] brand-font">1 500€ <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">/ mois HT</span></div>
              <ul className="space-y-4 md:space-y-5 text-xs md:text-sm text-white/60 mb-8 md:mb-12 flex-grow font-normal">
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-[#e0f83e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  1 visite usine / mois
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-[#e0f83e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Supervision production
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-[#e0f83e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Reporting mensuel complet
                </li>
              </ul>
              <a href="https://wa.me/8617724649317" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-4 md:py-5 bg-white/5 border border-white/10 hover:bg-white hover:text-black rounded-2xl md:rounded-3xl font-bold transition-all brand-font uppercase text-[10px] tracking-widest">S'inscrire</a>
            </div>

            {/* Avancé */}
            <div className="bg-[#e0f83e]/5 p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-[#e0f83e]/40 relative transform lg:scale-105 shadow-[0_30px_60px_rgba(224,248,62,0.1)] flex flex-col h-full mt-8 lg:mt-0">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#e0f83e] text-black px-4 md:px-6 py-1.5 md:py-2 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest brand-font shadow-xl">Recommandé</div>
              <h4 className="text-white font-semibold text-xl md:text-2xl mb-2 brand-font uppercase">Avancé</h4>
              <p className="text-[#e0f83e]/50 text-[10px] mb-8 md:mb-10 font-bold uppercase tracking-widest">Contrôle Multi-Sites</p>
              <div className="text-4xl md:text-5xl font-bold mb-8 md:mb-12 text-[#e0f83e] brand-font">2 500€ <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">/ mois HT</span></div>
              <ul className="space-y-4 md:space-y-5 text-xs md:text-sm text-white/80 mb-8 md:mb-12 flex-grow font-normal">
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-[#e0f83e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  2 visites usine / mois
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-[#e0f83e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Supervision multi-sites
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-[#e0f83e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Inspection terrain incluse
                </li>
              </ul>
              <a href="https://wa.me/8617724649317" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-5 md:py-6 bg-[#e0f83e] text-black hover:bg-white rounded-2xl md:rounded-3xl font-bold transition-all brand-font uppercase text-[10px] tracking-[0.2em]">S'inscrire</a>
            </div>

            {/* Premium */}
            <div className="bg-white/[0.03] p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-white/5 flex flex-col h-full hover:bg-white/[0.05] transition-all mt-4 lg:mt-0">
              <h4 className="text-white font-semibold text-xl md:text-2xl mb-2 brand-font uppercase">Premium</h4>
              <p className="text-white/30 text-[10px] mb-8 md:mb-10 font-bold uppercase tracking-widest">Sur Mesure</p>
              <div className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-white brand-font uppercase">Sur Devis</div>
              <p className="text-white/40 text-xs md:text-sm mb-8 md:mb-12 leading-relaxed font-normal flex-grow">
                Audit permanent et présence quotidienne pour les volumes industriels massifs et projets complexes.
              </p>
              <a href="https://wa.me/8617724649317" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-4 md:py-5 bg-white/5 border border-white/10 hover:bg-white hover:text-black rounded-2xl md:rounded-3xl font-bold transition-all brand-font uppercase text-[10px] tracking-widest">NOUS CONSULTER</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportPricing;
