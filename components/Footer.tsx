
import React from 'react';

interface FooterProps {
  onNavigate: (page: 'home' | 'operational-partner') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="py-20 md:py-32 bg-black border-t border-white/10">
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-1">
            <div className="flex items-center mb-8">
              <button onClick={() => onNavigate('home')} className="outline-none">
                <img 
                  src="https://cdn.prod.website-files.com/67da01f6581aaf0f61a82a0c/67da06de581aaf0f61acf7d9_BLK-removebg-preview.png" 
                  alt="Logo" 
                  className="h-10 w-auto brightness-0 invert" 
                />
              </button>
            </div>
            <p className="text-white/40 max-w-xs text-base leading-relaxed font-medium mb-8">
              Expertise en sourcing stratégique et logistique de bout en bout pour les entreprises exigeantes.
            </p>
            <div className="flex gap-5">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map(platform => (
                <a key={platform} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#e0f83e] hover:border-[#e0f83e] transition-all">
                  <span className="sr-only">{platform}</span>
                  <div className="w-4 h-4 bg-current rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-black text-white text-xs uppercase tracking-[0.3em] mb-8">Expertise</h4>
            <ul className="space-y-4 text-white/50 text-sm font-medium">
              <li className="hover:text-[#e0f83e] transition-colors"><button onClick={() => onNavigate('home')}>Sourcing Stratégique</button></li>
              <li className="hover:text-[#e0f83e] transition-colors"><button onClick={() => onNavigate('operational-partner')}>Relais Opérationnel Chine</button></li>
              <li className="hover:text-[#e0f83e] transition-colors"><button onClick={() => onNavigate('home')}>Logistique DDP</button></li>
              <li className="hover:text-[#e0f83e] transition-colors"><button onClick={() => onNavigate('home')}>Contrôle Qualité</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white text-xs uppercase tracking-[0.3em] mb-8">Contact Direct</h4>
            <ul className="space-y-5 text-white/50 text-sm font-medium">
              <li className="flex items-start gap-3">
                <span className="text-[#e0f83e]">Email:</span>
                <a href="mailto:contact@chinaprosupply.com" className="hover:text-white transition-colors">contact@chinaprosupply.com</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#e0f83e]">Tel:</span>
                <a href="tel:+8617724649317" className="hover:text-white transition-colors">+86 177 2464 9317</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#e0f83e]">WhatsApp:</span>
                <a href="https://wa.me/8617724649317" className="hover:text-white transition-colors">Chat Direct</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white text-xs uppercase tracking-[0.3em] mb-8">Siège Global</h4>
            <p className="text-white/50 text-sm leading-relaxed font-medium mb-4">
              19H, Maxgrand Plaza, No.3 Tai Yau St,<br/> San Po Kong, Hong Kong
            </p>
            <p className="text-white/30 text-[10px] uppercase font-bold tracking-widest mt-8">
              Bureaux opérationnels à Shenzhen & Guangzhou
            </p>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs font-medium">© 2024 ChinaPro Supply. Tous droits réservés. Excellence en Supply Chain.</p>
          <div className="flex gap-8 text-[10px] text-white/40 font-black uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-[#e0f83e] transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-[#e0f83e] transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-[#e0f83e] transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
