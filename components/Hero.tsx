
import React from 'react';

interface HeroProps {
  onNavigate?: (page: 'home' | 'operational-partner') => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-black overflow-hidden pt-20">
      {/* Visual Background Element */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 lg:via-black/40 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Logistics Hub" 
          className="w-full h-full object-cover opacity-40 lg:opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
        />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#e0f83e]/10 blur-[120px] rounded-full pointer-events-none animate-pulse-slow"></div>

      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-7xl relative z-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-[#e0f83e] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e0f83e]"></span>
            </span>
            <p className="text-[#e0f83e] font-bold tracking-[0.2em] uppercase text-[10px] brand-font">Sourcing & Logistique Directe</p>
          </div>
          
          <h1 className="fluid-h1 font-bold mb-6 tracking-tight leading-[1.05] text-white brand-font uppercase animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Accélérez vos <br/>
            <span className="text-gradient">Importations.</span>
          </h1>

          <p className="text-lg md:text-2xl font-normal text-white/50 mb-12 max-w-2xl leading-relaxed animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Le partenaire stratégique des entreprises européennes pour le <span className="text-white font-medium">Sourcing Expert</span> et la logistique <span className="text-white font-medium">DDP</span>. Zéro intermédiaire, contrôle total.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <a 
              href="https://form.typeform.com/to/ySMzswq3" 
              className="group bg-[#e0f83e] text-black px-10 py-5 rounded-full font-bold hover:bg-white transition-all transform hover:-translate-y-1 active:scale-95 shadow-[0_20px_40px_rgba(224,248,62,0.3)] text-lg flex items-center justify-center gap-3 brand-font uppercase"
            >
              Devis Gratuit
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <button 
              onClick={() => onNavigate?.('operational-partner')}
              className="bg-white/5 backdrop-blur-xl border border-white/20 text-white px-10 py-5 rounded-full font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-3 text-base brand-font active:scale-95 uppercase tracking-widest"
            >
              Relais en Chine
            </button>
          </div>

          {/* Quick Stats Summary */}
          <div className="mt-16 pt-8 border-t border-white/10 flex gap-12 animate-slide-up" style={{ animationDelay: '0.5s' }}>
             <div>
                <p className="text-white font-bold text-xl brand-font">48h</p>
                <p className="text-white/30 text-[9px] uppercase tracking-widest font-bold">Réponse Sourcing</p>
             </div>
             <div>
                <p className="text-white font-bold text-xl brand-font">DDP</p>
                <p className="text-white/30 text-[9px] uppercase tracking-widest font-bold">Livraison Incluse</p>
             </div>
             <div>
                <p className="text-white font-bold text-xl brand-font">100%</p>
                <p className="text-white/30 text-[9px] uppercase tracking-widest font-bold">Conformité</p>
             </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; opacity: 0; }
      `}</style>
    </section>
  );
};

export default Hero;
