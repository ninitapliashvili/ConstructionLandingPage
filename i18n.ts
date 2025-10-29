import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import translations from './translations';

type Locale = 'ka' | 'en' | 'ru';

interface I18nContextType {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string, options?: { returnObjects?: boolean }) => any;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

// Helper to get nested keys
const getNestedTranslation = (language: Locale, key: string): string | object | any[] => {
    return key.split('.').reduce((obj, k) => (obj as any)?.[k], translations[language]);
}

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [locale, setLocale] = useState<Locale>('en'); // Default to English

    useEffect(() => {
        const browserLang = navigator.language.split('-')[0] as Locale;
        if (['ka', 'en', 'ru'].includes(browserLang)) {
            setLocale(browserLang);
        }
    }, []);

    const t = (key: string, options: { returnObjects?: boolean } = { returnObjects: false }) => {
        const translation = getNestedTranslation(locale, key);
        if (translation === undefined) {
            console.warn(`Translation key "${key}" not found for locale "${locale}". Falling back to English.`);
            const fallback = getNestedTranslation('en', key);
            return fallback === undefined ? key : fallback;
        }
        return translation;
    };

    // FIX: Replaced JSX with React.createElement to be compatible with a .ts file.
    return React.createElement(I18nContext.Provider, { value: { locale, setLocale, t } }, children);
};

export const useTranslation = (): I18nContextType => {
    const context = useContext(I18nContext);
    if (context === undefined) {
        throw new Error('useTranslation must be used within an I18nProvider');
    }
    return context;
};
