
import React, { useState, useEffect } from 'react';
import Globe3D from './Globe3D';

const GlobalNetwork: React.FC = () => {
  const [mapWidth, setMapWidth] = useState(600);

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w < 480) setMapWidth(Math.min(300, w - 40));
      else if (w < 768) setMapWidth(450);
      else if (w < 1024) setMapWidth(500);
      else setMapWidth(650);
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <section className="py-20 md:py-32 bg-black relative overflow-hidden border-t border-white/5">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#e0f83e]/5 blur-[120px] rounded-full pointer-events-none opacity-30"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#e0f83e] animate-pulse"></span>
              <p className="text-[#e0f83e] font-bold tracking-[0.3em] uppercase text-[9px] brand-font">Présence Mondiale</p>
            </div>
            <h2 className="fluid-h2 font-bold mb-8 text-white brand-font uppercase leading-tight">
              Une infrastructure <br/> <span className="text-[#e0f83e]">sans frontières.</span>
            </h2>
            <p className="text-white/50 text-base md:text-lg leading-relaxed mb-10 font-normal">
              De Shenzhen à Paris, nous opérons sur les hubs logistiques les plus stratégiques de la planète. Notre réseau local nous permet d'intervenir en temps réel sur vos lignes de production.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="text-2xl font-bold text-[#e0f83e] mb-1 brand-font">5 Hubs</div>
                <div className="text-[10px] text-white/30 uppercase font-bold tracking-widest brand-font">Stratégiques</div>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="text-2xl font-bold text-[#e0f83e] mb-1 brand-font">24/7</div>
                <div className="text-[10px] text-white/30 uppercase font-bold tracking-widest brand-font">Supervision</div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 flex justify-center items-center relative">
            <div className="relative pointer-events-auto smooth-gpu">
              <div className="absolute inset-0 bg-[#e0f83e]/10 blur-[100px] rounded-full pointer-events-none"></div>
              <Globe3D size={mapWidth} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GlobalNetwork;
