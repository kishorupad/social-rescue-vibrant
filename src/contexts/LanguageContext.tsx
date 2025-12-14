import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ne';

interface Translations {
  [key: string]: {
    en: string;
    ne: string;
  };
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Translations = {
  // Header
  'nav.home': { en: 'Home', ne: 'होमपेज' },
  'nav.services': { en: 'Services', ne: 'सेवाहरू' },
  'nav.testimonials': { en: 'Success Stories', ne: 'सफलताका कथाहरू' },
  'nav.about': { en: 'About', ne: 'परिचय' },
  'nav.contact': { en: 'Contact', ne: 'सम्पर्क' },
  'nav.faq': { en: 'FAQ', ne: 'सामान्य प्रश्नहरू' },
  
  // Hero Section
  'hero.badge': { en: 'Professional Account Recovery', ne: 'पेशेवर खाता पुनर्प्राप्ति सेवा' },
  'hero.title': { en: 'Social Media Account Recovery Expert', ne: 'सोशल मिडिया खाता फिर्ता ल्याउने विशेषज्ञ' },
  'hero.description': { en: 'IT professional with over 7 years of experience helping clients recover hacked Facebook, Instagram, YouTube accounts and other social media platforms with a proven track record of success.', ne: '७ वर्षभन्दा बढी अनुभव भएका IT पेशेवर। ह्याक भएका फेसबुक, इन्स्टाग्राम, युट्युब र अन्य सोशल मिडिया खाताहरू फिर्ता ल्याउनमा सफलताको उच्च रेकर्ड।' },
  'hero.cta': { en: 'Get Help Now', ne: 'तुरुन्त मद्दत लिनुहोस्' },
  'hero.success': { en: 'View Success Stories', ne: 'सफलताका उदाहरणहरू हेर्नुहोस्' },
  
  // Services
  'services.title': { en: 'My Services', ne: 'हाम्रा सेवाहरू' },
  'services.subtitle': { en: 'Professional assistance for all your social media recovery needs', ne: 'तपाईंको सोशल मिडिया खाता फिर्ता ल्याउनका लागि पूर्ण सहयोग' },
  
  // Contact Form
  'contact.title': { en: 'Get in Touch', ne: 'सम्पर्क गर्नुहोस्' },
  'contact.subtitle': { en: 'Let me help you recover your account', ne: 'तपाईंको खाता फिर्ता ल्याउन हामी मद्दत गर्छौं' },
  'contact.name': { en: 'Your Name', ne: 'तपाईंको नाम' },
  'contact.email': { en: 'Your Email', ne: 'इमेल ठेगाना' },
  'contact.phone': { en: 'Phone Number', ne: 'मोबाइल नम्बर' },
  'contact.platform': { en: 'Platform', ne: 'कुन प्लेटफर्म' },
  'contact.platform.select': { en: 'Select a platform', ne: 'एउटा छान्नुहोस्' },
  'contact.message': { en: 'Describe Your Issue', ne: 'तपाईंको समस्या लेख्नुहोस्' },
  'contact.message.placeholder': { en: 'Please provide details about your account issue...', ne: 'तपाईंको खाताको समस्या के हो विस्तृत जानकारी दिनुहोस्...' },
  'contact.submit': { en: 'Submit Request', ne: 'पठाउनुहोस्' },
  'contact.sending': { en: 'Sending...', ne: 'पठाउँदै छ...' },
  
  // About
  'about.title': { en: 'About Me', ne: 'मेरो परिचय' },
  'about.subtitle': { en: 'IT Professional Specialized in Account Recovery', ne: 'खाता फिर्ता ल्याउनमा विशेषज्ञता हासिल गरेका IT पेशेवर' },
  'about.stats.success': { en: 'Success Rate', ne: 'सफलता दर' },
  'about.stats.recovered': { en: 'Accounts Recovered', ne: 'खाता फिर्ता' },
  'about.stats.experience': { en: 'Years Experience', ne: 'वर्षको अनुभव' },
  
  // FAQ
  'faq.title': { en: 'Frequently Asked Questions', ne: 'धेरै सोधिने प्रश्नहरू' },
  'faq.subtitle': { en: 'Get answers to common questions about account recovery', ne: 'खाता फिर्ता ल्याउने सम्बन्धी सामान्य प्रश्नहरूको जवाफ' },
  
  // Guarantee
  'guarantee.title': { en: 'My Guarantee to You', ne: 'हाम्रो ग्यारेन्टी' },
  'guarantee.subtitle': { en: 'Your satisfaction and security are my top priorities', ne: 'तपाईंको सन्तुष्टि र सुरक्षा नै हाम्रो पहिलो प्राथमिकता' },
  
  // Footer
  'footer.copyright': { en: 'All rights reserved.', ne: 'सबै अधिकार सुरक्षित।' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && savedLang === 'en') {
      setLanguage(savedLang);
    } else {
      // Always default to English
      setLanguage('en');
      localStorage.setItem('language', 'en');
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
