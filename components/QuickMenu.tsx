
import React from 'react';

interface QuickMenuProps {
  onNavigate: (page: 'home' | 'operational-partner') => void;
  currentPage: string;
}

const QuickMenu: React.FC<QuickMenuProps> = ({ onNavigate, currentPage }) => {
  const sections = [
    { name: 'Expertise Sourcing', href: '#services', page: 'home' },
    { name: 'Relais Opérationnel', page: 'operational-partner' },
    { name: 'Nos Tarifs', href: '#pricing', page: 'home' },
    { name: 'Réseau Mondial', href: '#global-network', page: 'home' },
    { name: 'Questions', href: '#faq', page: 'home' },
  ];

  const handleScroll = (link: any) => {
    if (link.page !== currentPage) {
      onNavigate(link.page);
      if (link.href) {
        setTimeout(() => {
          const el = document.querySelector(link.href);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
      }
    } else if (link.href) {
      const element = document.querySelector(link.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      onNavigate(link.page);
    }
  };

  return (
    <div className="relative w-full z-[80] bg-[#050505] border-b border-white/5 py-5 overflow-x-auto no-scrollbar">
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-start md:justify-center gap-10 md:gap-16 min-w-max">
        {sections.map((item, idx) => (
          <button
            key={idx}
            onClick={() => handleScroll(item)}
            className="group flex flex-col items-center gap-2 whitespace-nowrap outline-none transition-transform active:scale-95"
          >
            <span className={`text-[10px] md:text-[11px] font-black uppercase tracking-[0.25em] brand-font transition-all duration-300 ${
              (item.page === currentPage && !item.href) ? 'text-[#e0f83e]' : 'text-white/40 group-hover:text-white'
            }`}>
              {item.name}
            </span>
            <span className={`h-[2px] rounded-full bg-[#e0f83e] transition-all duration-500 ${
              (item.page === currentPage && !item.href) ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50'
            }`}></span>
          </button>
        ))}
      </div>
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default QuickMenu;
