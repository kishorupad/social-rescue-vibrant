import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Languages } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'ne' : 'en')}
      className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-custom-lightblue/30 hover:bg-custom-lightblue/50 transition-colors text-custom-teal font-medium"
      aria-label="Switch language"
    >
      <Languages className="h-4 w-4" />
      <span>{language === 'en' ? 'नेपाली' : 'English'}</span>
    </button>
  );
};

export default LanguageSwitcher;
