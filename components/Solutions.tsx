
import React from 'react';

const targets = [
  { name: "Marques Établies", icon: "💎" },
  { name: "Entreprises Industrielles", icon: "⚙️" },
  { name: "Hôtellerie & Immobilier", icon: "🏢" },
  { name: "Retail & Distribution", icon: "📦" }
];

const Solutions: React.FC = () => {
  return (
    <section className="py-20 md:py-32 lg:py-44 bg-[#0a0a0c] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#e0f83e]/5 md:bg-[#e0f83e]/10 blur-[100px] md:blur-[140px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 sm:px-10 max-w-7xl relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-28">
          <p className="text-[#e0f83e] font-bold mb-4 tracking-[0.3em] md:tracking-[0.4em] text-[9px] md:text-[11px] uppercase brand-font">NOTRE MISSION</p>
          <h2 className="fluid-h2 font-bold text-white leading-tight brand-font">Supervision d'Excellence pour Acteurs Stratégiques</h2>
          <p className="fluid-p text-white/80 md:text-white/90 mt-6 md:mt-8 max-w-2xl mx-auto leading-relaxed font-medium">
            ChinaPro Supply assure la supervision opérationnelle et la sécurisation des productions en Chine pour les marques francophones exigeantes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Card 1: Expertise */}
          <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] hover:border-[#e0f83e]/40 transition-all duration-500 group">
             <div className="text-4xl mb-6">🎯</div>
             <h3 className="text-2xl font-bold text-white mb-6 brand-font">Accompagnement Avancé</h3>
             <ul className="space-y-4 text-white/60">
                <li className="flex items-center gap-3">
                   <div className="w-1.5 h-1.5 bg-[#e0f83e] rounded-full"></div>
                   <span>Supervision multi-sites en temps réel</span>
                </li>
                <li className="flex items-center gap-3">
                   <div className="w-1.5 h-1.5 bg-[#e0f83e] rounded-full"></div>
                   <span>Gestion proactive des situations critiques</span>
                </li>
                <li className="flex items-center gap-3">
                   <div className="w-1.5 h-1.5 bg-[#e0f83e] rounded-full"></div>
                   <span>Contrôle & validation terrain sans concession</span>
                </li>
             </ul>
          </div>

          {/* Card 2: Cibles */}
          <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] hover:border-[#e0f83e]/40 transition-all duration-500 group">
             <div className="text-4xl mb-6">🚀</div>
             <h3 className="text-2xl font-bold text-white mb-6 brand-font">Secteurs Prioritaires</h3>
             <div className="grid grid-cols-1 gap-4">
                {targets.map((target, idx) => (
                   <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 group-hover:border-white/10 transition-colors">
                      <span className="text-xl">{target.icon}</span>
                      <span className="text-white font-semibold">{target.name}</span>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
