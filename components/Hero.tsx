import React from 'react';
import { useTranslation } from '../i18n';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const targetId = event.currentTarget.getAttribute('href')?.substring(1);
    if (targetId) {
      const targetElement = document.getElementById(targetId) as HTMLElement;
      if (targetElement) {
        const headerOffset = 80; // Height of the fixed header
        const targetPosition = targetElement.offsetTop - headerOffset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  };
  
  return (
    <section className="relative h-screen flex items-center justify-center text-white bg-slate-900">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10" 
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1581092919532-2b113d1b23a0?q=80&w=2070&auto=format&fit=crop')"}}>
      </div>
       <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-slate-900/10 z-10"></div>
      <div className="relative z-20 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 tracking-tight">
          {t('hero.title')}
        </h1>
        <h2 className="text-2xl md:text-4xl font-semibold text-teal-400 mb-6">
          {t('hero.subtitle')}
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-gray-300">
          {t('hero.description')}
        </p>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a href="#contact" onClick={handleLinkClick} className="bg-teal-600 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-teal-700 transition-all transform hover:scale-105 shadow-md hover:shadow-lg hover:shadow-teal-500/40">
            {t('hero.ctaPrimary')}
          </a>
          <a href="#how-it-works" onClick={handleLinkClick} className="border-2 border-slate-500 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-slate-700/50 transition-all">
            {t('hero.ctaSecondary')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;