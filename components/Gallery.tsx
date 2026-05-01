
import React from 'react';

const Gallery: React.FC = () => {
  return (
    <section className="py-20 md:py-32 lg:py-40 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-7xl">
        <div className="text-center mb-16 md:mb-24 max-w-3xl mx-auto">
          <p className="text-[#e0f83e] font-black mb-4 uppercase tracking-[0.4em] text-[10px] md:text-[11px] opacity-80">NOTRE VISION</p>
          <h2 className="fluid-h2 font-bold leading-tight tracking-tighter">
            Simplifier et sécuriser votre <span className="text-[#e0f83e]">importation</span> avec un accompagnement expert.
          </h2>
        </div>
        
        <div className="relative group rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border border-white/5 will-change-transform">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 md:opacity-0 group-hover:opacity-60 transition-opacity duration-700" />
          <img 
            src="https://cdn.prod.website-files.com/67da01f6581aaf0f61a82a0c/67db50d09d37f80623b05aca_verre1%20-%202025-02-23T020854.908.jpg" 
            alt="Processus d'importation professionnel" 
            loading="lazy"
            decoding="async"
            className="w-full h-[400px] md:h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-[2000ms]"
          />
          <div className="absolute bottom-10 left-10 z-20 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:block">
            <p className="text-white font-black text-2xl tracking-tighter">Excellence Logistique Chine-Europe</p>
          </div>
        </div>
        
        <div className="mt-16 md:mt-24 flex justify-center">
          <a 
            href="https://form.typeform.com/to/ySMzswq3" 
            className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-full font-bold flex items-center gap-4 text-lg hover:bg-[#e0f83e] hover:text-black transition-all transform hover:-translate-y-1 active:scale-95 shadow-xl"
          >
            Commencer mon projet
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12H19" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 5L19 12L12 19" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
