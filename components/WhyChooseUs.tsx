import React from 'react';
import { CheckCircleIcon } from './icons';
import { useTranslation } from '../i18n';

const HowItWorks: React.FC = () => {
  const { t } = useTranslation();
  const steps: { title: string, description: string }[] = t('howItWorks.steps', { returnObjects: true });
  const whatYouGet: string[] = t('howItWorks.whatYouGet.list', { returnObjects: true });

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-teal-600 font-semibold">{t('howItWorks.preTitle')}</span>
            <h2 className="text-4xl font-extrabold text-gray-800 mt-2 mb-6">{t('howItWorks.title')}</h2>
            <p className="text-gray-600 text-lg mb-8">
             {t('howItWorks.description')}
            </p>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start">
                   <div className="flex-shrink-0 h-8 w-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold mr-4 mt-1">{index + 1}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{step.title}</h3>
                    <p className="text-gray-600 mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block bg-white p-8 rounded-lg shadow-xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{t('howItWorks.whatYouGet.title')}</h3>
            <ul className="space-y-3">
                {whatYouGet.map((item, index) => (
                     <li key={index} className="flex items-center text-gray-700"><CheckCircleIcon className="h-6 w-6 text-teal-500 mr-3" /> {item}</li>
                ))}
            </ul>
             <img src="https://images.unsplash.com/photo-1542372147-9a10e206b0a2?q=80&w=1965&auto=format&fit=crop" alt="Excel Spreadsheet" className="mt-6 rounded-lg shadow-md" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
