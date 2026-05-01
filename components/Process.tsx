
import React from 'react';

const steps = [
  {
    title: "Complétez le formulaire",
    desc: "Remplissez notre formulaire en ligne avec les détails de votre projet. Nous analysons vos besoins spécifiques."
  },
  {
    title: "Recevez une proposition",
    desc: "Notre équipe vous envoie un devis détaillé sous 48h, incluant sourcing et prévisions logistiques."
  },
  {
    title: "Support & Livraison",
    desc: "Dès validation, nous gérons la production, le contrôle qualité et la livraison finale à votre porte."
  }
];

const Process: React.FC = () => {
  return (
    <section className="py-20 md:py-32 lg:py-40 relative bg-black overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-7xl relative z-10">
        <div className="text-center mb-16 md:mb-24 lg:mb-32">
          <p className="text-[#e0f83e] font-black mb-4 uppercase tracking-[0.4em] text-[10px] md:text-[11px] opacity-80">Étape par étape</p>
          <h2 className="fluid-h2 font-bold max-w-3xl mx-auto">
            Un processus simple pour <span className="text-[#e0f83e]">commencer maintenant</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 mb-16 md:mb-24">
          {steps.map((step, idx) => (
            <div key={idx} className="glass-card p-10 md:p-12 rounded-[2.5rem] relative overflow-hidden group hover:border-[#e0f83e]/30 transition-all duration-500 h-full flex flex-col">
              <div className="absolute -top-4 -right-4 p-6 text-7xl md:text-9xl font-black text-white/[0.03] group-hover:text-[#e0f83e]/10 transition-colors pointer-events-none select-none">0{idx + 1}</div>
              <div className="w-12 h-12 rounded-xl bg-[#e0f83e]/10 flex items-center justify-center mb-8 group-hover:bg-[#e0f83e] transition-colors duration-500">
                <span className="text-[#e0f83e] font-black group-hover:text-black">{idx + 1}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-6 group-hover:text-[#e0f83e] transition-colors leading-tight">{step.title}</h3>
              <p className="text-white/40 text-base md:text-lg leading-relaxed font-light group-hover:text-white/60 transition-colors">{step.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center">
          <a 
            href="https://form.typeform.com/to/ySMzswq3" 
            className="bg-[#e0f83e] text-black px-12 py-6 rounded-full font-black text-lg md:text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-[#e0f83e]/20"
          >
            Lancer mon sourcing
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;
