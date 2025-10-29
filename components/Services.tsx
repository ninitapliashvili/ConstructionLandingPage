import React from 'react';
import { PainPoint } from '../types';
import { BanknotesIcon, ChatBubbleLeftRightIcon, CalculatorIcon } from './icons';
import { useTranslation } from '../i18n';

interface PainPointCardProps {
  painPoint: PainPoint;
}

const PainPointCard: React.FC<PainPointCardProps> = ({ painPoint }) => {
    return (
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="text-teal-600 mb-4">{React.cloneElement(painPoint.icon as React.ReactElement, { className: "h-12 w-12" })}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{painPoint.title}</h3>
            <p className="text-gray-600">{painPoint.description}</p>
        </div>
    );
};

const ProblemSection: React.FC = () => {
  const { t } = useTranslation();

  const ICONS: { [key: string]: React.ReactNode } = {
    banknotes: <BanknotesIcon />,
    chat: <ChatBubbleLeftRightIcon />,
    calculator: <CalculatorIcon />,
  };
  
  const painPointsData: PainPoint[] = t('problem.painPoints', { returnObjects: true }).map((p: any) => ({...p, icon: ICONS[p.icon]}));

  return (
    <section id="problem" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-800">{t('problem.title')}</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">{t('problem.description')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {painPointsData.map(painPoint => (
                <PainPointCard key={painPoint.id} painPoint={painPoint} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;