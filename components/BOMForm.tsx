import React, { useState } from 'react';
import { useTranslation } from '../i18n';

const BOMForm: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    totalArea: '',
    numBedrooms: '1',
    numBathrooms: '1',
    ceilingHeight: '',
    propertyType: t('bomForm.fields.propertyTypes', { returnObjects: true })[0],
    currentCondition: t('bomForm.fields.conditions', { returnObjects: true })[0],
    additionalInfo: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend server.
    // The backend would then send an email to the company and an SMS to the client.
    console.log("Form data submitted:", formData);

    // Simulate sending an SMS
    alert(`SMS to ${formData.phone}: ${t('bomForm.success')}`);
    
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="max-w-2xl w-full mx-auto text-center p-8">
                 <h1 className="text-4xl font-extrabold text-teal-600 mb-4">{t('bomForm.success').split('!')[0]}!</h1>
                 <p className="text-lg text-gray-700">{t('bomForm.success').split('! ')[1]}</p>
            </div>
        </div>
    )
  }

  const inputClasses = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-shadow";
  const selectClasses = "mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 sm:text-sm rounded-md transition-shadow";

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">{t('bomForm.title')}</h1>
          <p className="mt-4 text-lg text-gray-600">{t('bomForm.description')}</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-10 bg-white p-10 shadow-2xl rounded-2xl space-y-8">
          
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-200 pb-3">{t('bomForm.sections.contact')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.firstName')}</label>
                <input type="text" name="firstName" id="firstName" required value={formData.firstName} onChange={handleChange} className={inputClasses}/>
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.lastName')}</label>
                <input type="text" name="lastName" id="lastName" required value={formData.lastName} onChange={handleChange} className={inputClasses}/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.email')}</label>
                <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className={inputClasses}/>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.phone')}</label>
                <input type="tel" name="phone" id="phone" required value={formData.phone} onChange={handleChange} className={inputClasses}/>
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-200 pb-3">{t('bomForm.sections.property')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                    <label htmlFor="totalArea" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.totalArea')}</label>
                    <input type="number" name="totalArea" id="totalArea" required value={formData.totalArea} onChange={handleChange} className={inputClasses}/>
                </div>
                 <div>
                    <label htmlFor="ceilingHeight" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.ceilingHeight')}</label>
                    <input type="number" step="0.1" name="ceilingHeight" id="ceilingHeight" required value={formData.ceilingHeight} onChange={handleChange} className={inputClasses}/>
                </div>
                <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.propertyType')}</label>
                    <select id="propertyType" name="propertyType" value={formData.propertyType} onChange={handleChange} className={selectClasses}>
                        {t('bomForm.fields.propertyTypes', { returnObjects: true }).map((type: string) => <option key={type}>{type}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="numBedrooms" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.numBedrooms')}</label>
                    <input type="number" name="numBedrooms" id="numBedrooms" min="0" required value={formData.numBedrooms} onChange={handleChange} className={inputClasses}/>
                </div>
                <div>
                    <label htmlFor="numBathrooms" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.numBathrooms')}</label>
                    <input type="number" name="numBathrooms" id="numBathrooms" min="0" required value={formData.numBathrooms} onChange={handleChange} className={inputClasses}/>
                </div>
                <div>
                    <label htmlFor="currentCondition" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.currentCondition')}</label>
                     <select id="currentCondition" name="currentCondition" value={formData.currentCondition} onChange={handleChange} className={selectClasses}>
                        {t('bomForm.fields.conditions', { returnObjects: true }).map((cond: string) => <option key={cond}>{cond}</option>)}
                    </select>
                </div>
            </div>
          </div>
          
           {/* Additional Info */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-200 pb-3">{t('bomForm.sections.project')}</h2>
            <div>
              <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-700">{t('bomForm.fields.additionalInfo')}</label>
              <textarea id="additionalInfo" name="additionalInfo" rows={4} value={formData.additionalInfo} onChange={handleChange} placeholder={t('bomForm.fields.additionalInfoPlaceholder')} className={`${inputClasses} resize-y`}></textarea>
            </div>
          </div>

          <div className="text-center pt-4">
            <button type="submit" className="w-full md:w-auto inline-flex justify-center py-3 px-12 border border-transparent shadow-sm text-lg font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-transform transform hover:scale-105">
              {t('bomForm.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BOMForm;