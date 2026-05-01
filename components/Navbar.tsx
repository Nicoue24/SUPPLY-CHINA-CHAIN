
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (page: 'home' | 'operational-partner') => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sourcing Expert', href: '#services', page: 'home' },
    { name: 'Logistique Mondiale', href: '#global-network', page: 'home' },
    { name: 'Relais en Chine', page: 'operational-partner' },
    { name: 'Livraison DDP', href: '#pricing', page: 'home' },
  ];

  const handleLinkClick = (link: any) => {
    if (link.page !== currentPage) {
      onNavigate(link.page);
    } else if (link.href) {
      const el = document.querySelector(link.href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        onNavigate('home');
        setTimeout(() => {
          const newEl = document.querySelector(link.href);
          if (newEl) newEl.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled || currentPage !== 'home' 
          ? 'bg-black/95 backdrop-blur-2xl py-4 border-b border-white/10 shadow-2xl' 
          : 'bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center max-w-7xl">
        {/* Logo */}
        <button 
          onClick={() => { onNavigate('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }} 
          className="relative z-[101] flex items-center transition-transform hover:scale-105 outline-none"
        >
          <img 
            src="https://cdn.prod.website-files.com/67da01f6581aaf0f61a82a0c/67da06de581aaf0f61acf7d9_BLK-removebg-preview.png" 
            alt="China Pro Supply Logo" 
            className="h-8 md:h-10 w-auto brightness-0 invert"
          />
        </button>

        {/* Desktop Menu - Visible on large screens */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleLinkClick(link)}
              className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors brand-font outline-none ${
                (link.page === currentPage && !link.href) || (link.href && link.page === currentPage) 
                  ? 'text-[#e0f83e]' 
                  : 'text-white/60 hover:text-[#e0f83e]'
              }`}
            >
              {link.name}
            </button>
          ))}
          
          <a 
            href="https://form.typeform.com/to/ySMzswq3" 
            className="bg-[#e0f83e] text-black px-8 py-3.5 rounded-full text-[10px] font-black hover:bg-white transition-all transform hover:scale-105 shadow-xl shadow-[#e0f83e]/10 brand-font uppercase tracking-widest"
          >
            Devis gratuit
          </a>
        </div>

        {/* Note: Hamburger menu removed as per user request */}
      </div>
    </nav>
  );
};

export default Navbar;
