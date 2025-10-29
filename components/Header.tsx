import React, { useState, useEffect } from 'react';
import { useTranslation } from '../i18n';
import { ChevronDownIcon } from './icons';

const LanguageSwitcher: React.FC = () => {
    const { locale, setLocale } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);

    const languages = [
        { code: 'ka', name: 'KA' },
        { code: 'en', name: 'EN' },
        { code: 'ru', name: 'RU' },
    ];

    const selectedLanguage = languages.find(l => l.code === locale)?.name;

    return (
        <div className="relative">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="text-sm flex items-center text-gray-600 hover:text-teal-600 font-semibold transition-colors"
            >
                <span>{selectedLanguage}</span>
                <ChevronDownIcon className="h-4 w-4 ml-1"/>
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-24 bg-white rounded-md shadow-lg z-10">
                    {languages.map(lang => (
                        <a
                            key={lang.code}
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setLocale(lang.code as 'ka' | 'en' | 'ru');
                                setIsOpen(false);
                            }}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                            {lang.name}
                        </a>
                    ))}
                </div>
            )}
        </div>
    )
}


const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const targetId = event.currentTarget.getAttribute('href')?.substring(1);
    if (targetId) {
      const targetElement = document.getElementById(targetId) as HTMLElement;
      if (targetElement) {
        const headerOffset = 80; // Height of the fixed header
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between md:grid md:grid-cols-[auto_1fr_auto] md:gap-x-8">
          
          {/* Col 1: Logo */}
          <div className="md:justify-self-start">
            <a href="#" onClick={handleLogoClick} className="text-2xl font-bold text-gray-800">
              Renova<span className="text-teal-600">BOM</span>
            </a>
          </div>
          
          {/* Col 2: Desktop Navigation */}
          <nav className="hidden md:block md:justify-self-center">
              <div className="flex items-center space-x-6">
                <a href="#how-it-works" onClick={handleLinkClick} className="text-sm text-gray-600 hover:text-teal-600 font-semibold transition-colors whitespace-nowrap">{t('header.nav.howItWorks')}</a>
                <a href="#why-us" onClick={handleLinkClick} className="text-sm text-gray-600 hover:text-teal-600 font-semibold transition-colors">{t('header.nav.whyUs')}</a>
                <a href="#testimonials" onClick={handleLinkClick} className="text-sm text-gray-600 hover:text-teal-600 font-semibold transition-colors">{t('header.nav.testimonials')}</a>
                <a href="#faq" onClick={handleLinkClick} className="text-sm text-gray-600 hover:text-teal-600 font-semibold transition-colors">{t('header.nav.faq')}</a>
              </div>
          </nav>

          {/* Col 3: Right Aligned Actions & Mobile Menu Button */}
          <div className="flex items-center justify-end">
            <div className="hidden md:flex items-center space-x-4">
                <LanguageSwitcher />
                <a href="#contact" onClick={handleLinkClick} className="text-sm bg-teal-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-teal-700 transition-all whitespace-nowrap">
                    {t('header.cta')}
                </a>
            </div>

            <button className="md:hidden text-gray-800" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
               {isMobileMenuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
               ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
               )}
            </button>
          </div>
        </div>
      </div>
    </header>
    
    {/* Mobile Menu */}
    <div className={`fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden transition-opacity duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
      <nav className="flex flex-col items-center text-center space-y-8">
        <a href="#how-it-works" onClick={handleLinkClick} className="text-2xl text-gray-700 hover:text-teal-600 font-semibold">{t('header.nav.howItWorks')}</a>
        <a href="#why-us" onClick={handleLinkClick} className="text-2xl text-gray-700 hover:text-teal-600 font-semibold">{t('header.nav.whyUs')}</a>
        <a href="#testimonials" onClick={handleLinkClick} className="text-2xl text-gray-700 hover:text-teal-600 font-semibold">{t('header.nav.testimonials')}</a>
        <a href="#faq" onClick={handleLinkClick} className="text-2xl text-gray-700 hover:text-teal-600 font-semibold">{t('header.nav.faq')}</a>
        <div className="pt-4">
          <a href="#contact" onClick={handleLinkClick} className="bg-teal-600 text-white font-bold py-4 px-10 rounded-lg text-xl hover:bg-teal-700 transition-all">
              {t('header.cta')}
          </a>
        </div>
         <div className="pt-8">
            <LanguageSwitcher />
        </div>
      </nav>
    </div>
    </>
  );
};

export default Header;