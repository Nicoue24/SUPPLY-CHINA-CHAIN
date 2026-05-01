
import React, { useState } from 'react';

interface OperationalPartnerPageProps {
  onNavigate: (page: 'home' | 'operational-partner') => void;
}

type Category = 'all' | 'supervision' | 'visites' | 'controle' | 'reporting';

const OperationalPartnerPage: React.FC<OperationalPartnerPageProps> = ({ onNavigate }) => {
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
    <div className="bg-black text-white animate-fadeIn font-sans selection:bg-[#e0f83e] selection:text-black">
      
      {/* SECTION HERO — Votre relais opérationnel (Dynamique & Non-stable) */}
      <section className="relative pt-32 pb-16 md:pt-56 md:pb-32 overflow-hidden border-b border-white/5">
        {/* Animated Background Glows */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-[#e0f83e]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none opacity-50 animate-float-slow"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#7c3aed]/5 blur-[100px] rounded-full translate-y-1/4 -translate-x-1/4 pointer-events-none opacity-30 animate-float"></div>

        <div className="container mx-auto px-5 sm:px-10 lg:px-16 max-w-7xl relative z-10">
          <div className="max-w-4xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 mb-6 md:mb-8 backdrop-blur-md animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <span className="h-2 w-2 rounded-full bg-[#e0f83e] animate-pulse"></span>
              <p className="text-[#e0f83e] font-medium tracking-[0.2em] uppercase text-[9px] brand-font">Relais Opérationnel Chine</p>
            </div>
            <h1 className="fluid-h1 font-bold mb-6 md:mb-8 leading-[1.05] brand-font uppercase animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Votre relais <br className="hidden md:block"/> <span className="text-gradient">opérationnel en Chine.</span>
            </h1>
            <p className="text-base md:text-2xl text-white/50 mb-8 md:mb-12 max-w-3xl leading-relaxed font-normal mx-auto md:mx-0 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              Externalisez la supervision locale de votre production tout en conservant un contrôle stratégique total depuis l’Europe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <a href="https://form.typeform.com/to/ySMzswq3" className="bg-[#e0f83e] text-black px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg hover:bg-white transition-all transform hover:-translate-y-1 shadow-2xl shadow-[#e0f83e]/20 brand-font uppercase">
                Demander un devis
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — LE PROBLÈME */}
      <section id="problem" className="py-16 md:py-32 bg-[#050505] scroll-mt-24">
        <div className="container mx-auto px-5 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="lg:col-span-5">
              <h2 className="fluid-h2 font-bold brand-font mb-6 md:mb-8 uppercase leading-tight">Pourquoi une présence locale est <span className="text-red-500">indispensable</span></h2>
              <div className="space-y-6">
                <p className="text-white/60 text-base md:text-lg leading-relaxed font-normal">
                  Produire en Chine sans supervision terrain expose votre entreprise à des risques systémiques :
                </p>
                <div className="p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-red-500/5 border border-red-500/10">
                  <p className="text-white font-medium mb-2 italic text-sm md:text-base">"Ouvrir un bureau local est coûteux. Ne pas avoir de relais sur place est encore plus risqué."</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {[
                { t: "Retards de production", d: "Dérives de planning non signalées par le fournisseur." },
                { t: "Non-conformités", d: "Défauts découverts seulement à l'ouverture du conteneur en Europe." },
                { t: "Communication", d: "Incompréhensions techniques liées à la barrière culturelle." },
                { t: "Dépendance", d: "Manque d'alternative face aux décisions unilatérales des usines." },
                { t: "Transparence", d: "Absence de vision réelle sur l'avancement des chaînes." },
                { t: "Isolation", d: "Difficulté d'intervention immédiate en cas de litige." }
              ].map((item, i) => (
                <div key={i} className="glass-card p-6 md:p-8 rounded-2xl md:rounded-3xl border-white/5 flex flex-col hover:border-red-500/20 transition-all">
                  <h3 className="text-white font-semibold mb-2 brand-font uppercase text-base md:text-lg">{item.t}</h3>
                  <p className="text-white/40 text-xs md:text-sm leading-relaxed font-normal">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — LA SOLUTION */}
      <section id="solution" className="py-16 md:py-40 relative overflow-hidden bg-black scroll-mt-24">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#e0f83e]/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-5 max-w-5xl text-center relative z-10">
          <div className="mb-8 inline-block px-4 py-1.5 rounded-full border border-[#e0f83e]/30 bg-[#e0f83e]/5 text-[#e0f83e] text-[9px] font-bold tracking-[0.3em] brand-font uppercase">Implantation Directe</div>
          <h2 className="fluid-h2 font-bold brand-font mb-6 md:mb-10 uppercase">Un partenaire implanté à <span className="text-[#e0f83e]">Shenzhen</span></h2>
          <p className="text-lg md:text-3xl text-white/80 leading-relaxed mb-8 md:mb-12 font-medium max-w-4xl mx-auto">
            China Pro Supply agit comme votre <span className="text-[#e0f83e] font-bold">relais opérationnel permanent</span> en Chine.
          </p>
          <p className="text-white/40 text-base md:text-xl leading-relaxed max-w-3xl mx-auto mb-10 md:mb-16 font-normal">
            Basé à Shenzhen, au cœur de l’écosystème industriel, nous assurons une présence terrain active auprès de vos fabricants et intervenons directement lorsque cela est nécessaire.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="p-8 md:p-10 bg-white/5 rounded-[2rem] md:rounded-[3rem] border border-white/10 backdrop-blur-xl">
               <div className="text-[#e0f83e] text-[10px] font-bold mb-3 brand-font uppercase tracking-widest">Contrôle</div>
               <p className="text-xl md:text-2xl font-bold brand-font uppercase">Vous conservez la stratégie.</p>
            </div>
            <div className="p-8 md:p-10 bg-white/5 rounded-[2rem] md:rounded-[3rem] border border-white/10 backdrop-blur-xl">
               <div className="text-[#e0f83e] text-[10px] font-bold mb-3 brand-font uppercase tracking-widest">Sécurité</div>
               <p className="text-xl md:text-2xl font-bold brand-font uppercase">Nous sécurisons l’exécution.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — DÉTAILS DE L’ACCOMPAGNEMENT (ID: services pour Navbar) */}
      <section id="services" className="py-16 md:py-32 bg-[#020202] scroll-mt-24">
        <div className="container mx-auto px-5 max-w-7xl">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="fluid-h2 font-bold brand-font uppercase tracking-tight">Services Opérationnels</h2>
            <div className="h-1 w-16 md:w-20 bg-[#e0f83e] mx-auto mt-6 md:mt-8 opacity-50 mb-10"></div>
          </div>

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 min-h-[400px]">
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
      </section>

      {/* SECTION 4 — MODÈLE D’ENGAGEMENT & FORMULES (ID: pricing pour Navbar) */}
      <section id="pricing" className="py-16 md:py-40 bg-black scroll-mt-24">
        <div className="container mx-auto px-5 max-w-7xl">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="fluid-h2 font-bold brand-font text-center mb-4 md:mb-8 uppercase tracking-tight">
              Nos Formules d'<span className="text-[#e0f83e] font-bold">Engagement</span>
            </h2>
            <p className="text-[#e0f83e] font-bold tracking-[0.3em] uppercase text-[10px] mb-6 md:mb-8 brand-font">Prise en charge terrain immédiate</p>
            <p className="text-white/30 text-sm md:text-base max-w-2xl mx-auto font-normal px-4">
              Sécurisez vos opérations avec une équipe dédiée sur place.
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
                  Suivi production
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-[#e0f83e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Reporting complet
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
                  Audit terrain inclus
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
                Présence quotidienne pour projets industriels massifs et complexes.
              </p>
              <a href="https://wa.me/8617724649317" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-4 md:py-5 bg-white/5 border border-white/10 hover:bg-white hover:text-black rounded-2xl md:rounded-3xl font-bold transition-all brand-font uppercase text-[10px] tracking-widest">NOUS CONSULTER</a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — POSITIONNEMENT FINAL & CTA */}
      <section id="contact" className="py-20 md:py-48 bg-black relative border-t border-white/5 scroll-mt-24">
        <div className="container mx-auto px-5 max-w-5xl text-center relative z-10">
          <h2 className="text-2xl md:text-6xl font-bold brand-font mb-10 md:mb-16 leading-tight uppercase">
            Votre bureau local <br className="md:hidden"/> est déjà ouvert.
          </h2>
          <p className="text-base md:text-2xl text-white/40 leading-relaxed mb-12 md:mb-20 max-w-3xl mx-auto font-normal">
            Gagnez en sérénité et en efficacité avec un <span className="text-white font-bold">relais opérationnel fiable</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
             <button onClick={() => window.location.href='https://form.typeform.com/to/ySMzswq3'} className="bg-[#e0f83e] text-black px-8 md:px-12 py-4 md:py-6 rounded-full font-bold text-base md:text-xl brand-font shadow-2xl shadow-[#e0f83e]/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-tight">
                Demander un devis
             </button>
             <button onClick={() => onNavigate('home')} className="px-8 md:px-12 py-4 md:py-6 bg-white/5 hover:bg-white/10 rounded-full font-bold border border-white/10 brand-font text-xs uppercase tracking-widest transition-all">
                Retour Accueil
             </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-40px) translateX(-20px); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; opacity: 0; }
        .scroll-mt-24 { scroll-margin-top: 6rem; }
      `}</style>

    </div>
  );
};

export default OperationalPartnerPage;
