import React, { useState } from 'react';
import { FaqItem } from '../types';
import { ChevronDownIcon } from './icons';
import { useTranslation } from '../i18n';

const FaqAccordionItem: React.FC<{ faq: FaqItem, isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200 py-4">
            <button
                className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <span>{faq.question}</span>
                <ChevronDownIcon className={`h-6 w-6 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <p className="pt-2 text-gray-600">
                        {faq.answer}
                    </p>
                </div>
            </div>
        </div>
    );
}


const FAQ: React.FC = () => {
    const { t } = useTranslation();
    const faqData: FaqItem[] = t('faq.questions', { returnObjects: true });
    const [openFaq, setOpenFaq] = useState<number | null>(1);

    const handleToggle = (id: number) => {
        setOpenFaq(openFaq === id ? null : id);
    };

    return (
        <section id="faq" className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-gray-800">{t('faq.title')}</h2>
                    <p className="text-lg text-gray-600 mt-4">{t('faq.description')}</p>
                </div>
                <div>
                    {faqData.map(faq => (
                        <FaqAccordionItem 
                            key={faq.id} 
                            faq={faq}
                            isOpen={openFaq === faq.id}
                            onClick={() => handleToggle(faq.id)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
