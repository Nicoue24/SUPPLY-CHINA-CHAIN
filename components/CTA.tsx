
import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-12 md:py-24 bg-black">
      <div className="container mx-auto px-6 sm:px-10 lg:px-16">
        <div className="bg-gradient-to-br from-[#e0f83e] to-[#c7e000] p-8 sm:p-12 md:p-20 rounded-[2.5rem] md:rounded-[3.5rem] text-black relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-[1.1] tracking-tight">Votre succès, notre priorité</h2>
            <p className="text-lg md:text-xl font-medium mb-12 opacity-80 leading-relaxed">
              Prêt à transformer votre logistique ? Nos experts vous accompagnent pour chaque étape de votre importation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a 
                href="https://form.typeform.com/to/ySMzswq3" 
                className="bg-black text-white px-10 py-5 rounded-full font-black flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-xl"
              >
                Demander un devis
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a 
                href="https://wa.me/8617724649317" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/20 backdrop-blur-md border border-black/5 px-10 py-5 rounded-full font-bold text-center hover:bg-black hover:text-white transition-all active:scale-95"
              >
                Parlons sur WhatsApp
              </a>
            </div>
          </div>
          
          <div className="absolute bottom-0 right-0 h-[80%] w-1/2 opacity-[0.05] pointer-events-none hidden lg:block transform translate-x-1/4 translate-y-1/4 rotate-12">
            <img 
              src="https://cdn.prod.website-files.com/67da01f6581aaf0f61a82a0c/67da06de581aaf0f61acf7d9_BLK-removebg-preview.png" 
              alt="" 
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
