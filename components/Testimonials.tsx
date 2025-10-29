import React from 'react';
import { Testimonial } from '../types';
import { useTranslation } from '../i18n';

interface TestimonialsProps {
    testimonials: Testimonial[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  const { t } = useTranslation();
  return (
    <section id="testimonials" className="py-20 bg-slate-800 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold">{t('testimonials.title')}</h2>
          <p className="text-lg text-slate-300 mt-4 max-w-2xl mx-auto">{t('testimonials.description')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-slate-700 p-8 rounded-lg shadow-xl">
              <p className="text-lg italic text-slate-200 mb-6">"{testimonial.quote}"</p>
              <div>
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-teal-400">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
