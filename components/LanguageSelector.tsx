import React from 'react';
import { LANGUAGE_TEMPLATES } from '../config/salonData';

interface LanguageSelectorProps {
  currentLanguage: 'ja' | 'en' | 'zh' | 'ko';
  onLanguageChange: (language: 'ja' | 'en' | 'zh' | 'ko') => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onLanguageChange
}) => {
  return (
    <div className="fixed top-4 right-4 z-40">
      <div className="flex space-x-1 bg-white rounded-lg shadow-md p-1">
        {Object.entries(LANGUAGE_TEMPLATES).map(([code, config]) => (
          <button
            key={code}
            onClick={() => onLanguageChange(code as 'ja' | 'en' | 'zh' | 'ko')}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              currentLanguage === code
                ? 'bg-cyan-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            title={config.name}
          >
            <span className="text-lg mr-1">{config.flag}</span>
            <span className="hidden sm:inline">{config.code.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </div>
  );
};