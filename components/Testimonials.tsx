
import React from 'react';

const testimonials = [
  {
    name: "Maximilien",
    company: "Maison de Vigny",
    img: "https://cdn.prod.website-files.com/67da01f6581aaf0f61a82a0c/67ea9ef4cc3d2b5eab8e0320_photo_2025-03-31_13-52-49.jpg",
    text: "“Grâce à ChinaPro Supply, nous avons pu importer des équipements de haute qualité à des prix compétitifs. Leur expertise et leur réactivité ont fait toute la différence.”"
  },
  {
    name: "Elise",
    company: "InnovaPro",
    img: "https://cdn.prod.website-files.com/67da01f6581aaf0f61a82a0c/67ea9fc2d1436f9c3c1127b9_verre1%20-%202025-03-15T185321.100.jpg",
    text: "“Après un an de travail à leurs côtés, ma logistique est entièrement déléguée et très bien gérée ! Merci pour ce gain de sérénité quotidien.”"
  },
  {
    name: "William",
    company: "La Princière",
    img: "https://cdn.prod.website-files.com/67da01f6581aaf0f61a82a0c/67ea9ef60df25249e2af7401_photo_2025-03-31_13-51-25.jpg",
    text: "“Travailler avec China Pro Supply a été une expérience remarquable. Leur expertise m’a permis d’établir un excellent suivi. Toujours disponible et clair.”"
  },
  {
    name: "Jean-Pierre",
    company: "Boutique Art de Vivre",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    text: "“Le service DDP est tout simplement révolutionnaire pour notre structure. Nous recevons nos stocks directement à l'entrepôt, taxes payées et sans aucune friction administrative.”"
  },
  {
    name: "Sophie",
    company: "TechMarket Europe",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    text: "“Les rapports d'audit d'usine sont d'une précision chirurgicale. Cela nous a permis d'écarter des fournisseurs non conformes avant même le premier acompte.”"
  },
  {
    name: "Thomas",
    company: "Maison Connectée",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    text: "“Enfin un partenaire qui comprend les enjeux de qualité européens tout en maîtrisant les codes du marché chinois. Une collaboration devenue indispensable pour notre croissance.”"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 md:py-32 lg:py-40 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-12 md:mb-20">
          <p className="text-[#e0f83e] font-bold mb-4 uppercase tracking-[0.3em] md:tracking-[0.4em] text-[9px] md:text-[11px] brand-font">Témoignages Clients</p>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tighter leading-tight brand-font">
            Ils nous font <span className="text-[#e0f83e]">confiance</span>
          </h2>
          <p className="text-white/40 mt-6 max-w-2xl mx-auto font-medium text-sm md:text-base">
            Découvrez pourquoi les leaders de l'industrie choisissent ChinaPro Supply pour sécuriser leurs importations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white/[0.03] border border-white/10 p-8 md:p-10 lg:p-12 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col hover:border-[#e0f83e]/30 transition-all duration-500 group h-full">
              <div className="flex text-[#e0f83e] mb-6 md:mb-8">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 md:w-5 md:h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 italic mb-8 md:mb-10 text-base md:text-lg lg:text-xl flex-grow leading-relaxed font-light">
                {t.text}
              </p>
              <div className="flex items-center gap-4 md:gap-5 mt-auto border-t border-white/5 pt-6 md:pt-8">
                <img src={t.img} alt={t.name} className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-white/10 group-hover:border-[#e0f83e]/50 transition-colors" />
                <div>
                  <div className="font-bold text-white text-base md:text-lg lg:text-xl group-hover:text-[#e0f83e] transition-colors brand-font">{t.name}</div>
                  <div className="text-[8px] md:text-[9px] lg:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-[#e0f83e]/70 font-bold mt-1 brand-font">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
