import React from 'react';
import { CheckCircleIcon, XCircleIcon } from './icons';
import { useTranslation } from '../i18n';

const Differentiation: React.FC = () => {
  const { t } = useTranslation();
  const renovaBOMAdvantages: string[] = t('differentiation.advantages', { returnObjects: true });
  const oldWayDisadvantages: string[] = t('differentiation.disadvantages', { returnObjects: true });

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-800">{t('differentiation.title')}</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">{t('differentiation.description')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-teal-50/50 p-8 rounded-xl border-2 border-teal-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">{t('differentiation.ourPlan')}</h3>
            <ul className="space-y-4">
              {renovaBOMAdvantages.map((advantage, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{advantage}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">{t('differentiation.theirEstimate')}</h3>
            <ul className="space-y-4">
              {oldWayDisadvantages.map((disadvantage, index) => (
                <li key={index} className="flex items-start">
                  <XCircleIcon className="h-6 w-6 text-red-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{disadvantage}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentiation;