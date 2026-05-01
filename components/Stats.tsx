
import React from 'react';

const stats = [
  { value: "5000+", label: "Expéditions", desc: "Traitées avec succès" },
  { value: "48h", label: "Réactivité", desc: "Délai moyen de sourcing" },
  { value: "98%", label: "Rétention", desc: "Satisfaction de nos partenaires" },
  { value: "24/7", label: "Disponibilité", desc: "Experts France & Chine" }
];

const Stats: React.FC = () => {
  return (
    <section className="py-12 md:py-24 bg-black relative border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 md:gap-10">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group animate-fadeIn smooth-gpu" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#e0f83e] mb-2 tracking-tighter transition-transform group-hover:scale-105 duration-500 brand-font">
                {stat.value}
              </div>
              <div className="text-white font-bold text-[10px] md:text-sm uppercase tracking-wider mb-1 brand-font">
                {stat.label}
              </div>
              <div className="text-white/30 text-[9px] md:text-xs font-normal uppercase tracking-[0.1em]">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
