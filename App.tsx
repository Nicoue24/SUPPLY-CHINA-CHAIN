
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickMenu from './components/QuickMenu';
import GlobalNetwork from './components/GlobalNetwork';
import Partners from './components/Partners';
import Solutions from './components/Solutions';
import Services from './components/Services';
import Process from './components/Process';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import OperationalPartnerPage from './components/OperationalPartnerPage';
import SupportPricing from './components/SupportPricing';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'operational-partner'>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateTo = (page: 'home' | 'operational-partner') => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#e0f83e] selection:text-black font-sans">
      <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero onNavigate={navigateTo} />
            <QuickMenu onNavigate={navigateTo} currentPage={currentPage} />
            <GlobalNetwork />
            <Partners />
            <Services />
            <WhyUs />
            <SupportPricing />
            <Stats />
            <Process />
            <Testimonials />
            <Solutions />
            <Gallery />
            <FAQ />
            <CTA />
          </>
        ) : (
          <>
            <OperationalPartnerPage onNavigate={navigateTo} />
            {/* On réinjecte le menu rapide aussi sur la page partenaire pour la cohérence */}
            <div className="sticky bottom-0 z-50">
               <QuickMenu onNavigate={navigateTo} currentPage={currentPage} />
            </div>
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
