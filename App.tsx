import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSection from './components/Services';
import Differentiation from './components/Projects';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/WhyChooseUs';
import FAQ from './components/CTA';
import FinalCTA from './components/Footer';
import BOMForm from './components/BOMForm';
import { I18nProvider, useTranslation } from './i18n';
import { Testimonial } from './types';

const PageContent: React.FC<{ onPay: () => void }> = ({ onPay }) => {
    const { t } = useTranslation();
    const testimonialsData: Testimonial[] = t('testimonials.list', { returnObjects: true });

    return (
        <>
            <Header />
            <main>
                <Hero />
                <ProblemSection />
                <HowItWorks />
                <Differentiation />
                <Testimonials testimonials={testimonialsData}/>
                <FAQ />
            </main>
            <FinalCTA onPay={onPay} />
        </>
    );
};

const App: React.FC = () => {
    const [isPaid, setIsPaid] = useState(false);

    // Simulate payment and show the form
    const handlePayment = () => {
        // In a real application, you would integrate a payment gateway here.
        // For example, Stripe, Braintree, or a local provider like TBC Pay/Payze.
        console.log("Payment successful (simulation)!");
        setIsPaid(true);
    };

    return (
        <I18nProvider>
            <div className="bg-white text-gray-800 antialiased">
                {isPaid ? <BOMForm /> : <PageContent onPay={handlePayment} />}
            </div>
        </I18nProvider>
    );
}

export default App;
