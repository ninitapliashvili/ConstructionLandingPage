import React from 'react';
import { useTranslation } from '../i18n';

interface FinalCTAProps {
  onPay: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onPay }) => {
  const { t } = useTranslation();

  return (
    <>
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
         <div className="bg-slate-800 rounded-lg p-8 md:p-12 lg:p-16 shadow-lg max-w-4xl mx-auto">
            <h2 className="text-4xl font-extrabold text-white">{t('finalCta.title')}</h2>
            <p className="text-lg text-slate-300 mt-4 mb-8 max-w-2xl mx-auto">
                {t('finalCta.description')}
            </p>
            <button 
                onClick={onPay}
                className="bg-teal-600 text-white font-bold py-4 px-10 rounded-lg text-xl hover:bg-teal-700 transition-transform transform hover:scale-105 inline-block">
                {t('finalCta.cta')}
            </button>
         </div>
      </div>
    </section>
    <footer className="bg-gray-800 text-gray-400">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white">Renova<span className="text-teal-500">BOM</span></h3>
             <p className="text-sm">&copy; {new Date().getFullYear()} RenovaBOM. {t('footer.rights')}</p>
          </div>
          <div className="mt-4 md:mt-0">
             <a href="#" className="text-sm hover:text-teal-400 transition-colors">{t('footer.terms')}</a>
             <span className="mx-2">|</span>
             <a href="#" className="text-sm hover:text-teal-400 transition-colors">{t('footer.privacy')}</a>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default FinalCTA;
