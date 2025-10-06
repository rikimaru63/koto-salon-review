import React from 'react';
import { REVIEW_PLATFORMS } from '../config/salonData';
import { translations } from '../config/translations';

interface PlatformSelectorProps {
  language: 'ja' | 'en' | 'zh' | 'ko';
  onSelect: (platformId: string) => void;
}

export const PlatformSelector: React.FC<PlatformSelectorProps> = ({ language, onSelect }) => {
  const t = translations[language].platformSelect;
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-6 w-full ring-1 ring-gray-900/5">
      <h2 className="text-lg font-bold text-cyan-700 mb-2">{t.title}</h2>
      <p className="text-sm text-gray-600 mb-4">{t.description}</p>
      
      <div className="grid grid-cols-2 gap-3">
        {Object.values(REVIEW_PLATFORMS).map((platform) => (
          <button
            key={platform.id}
            onClick={() => onSelect(platform.id)}
            className="flex items-center justify-center space-x-2 p-4 border-2 border-gray-200 rounded-lg hover:border-cyan-500 hover:bg-cyan-50 transition-all duration-200 group"
          >
            <span className="text-2xl">{platform.icon}</span>
            <span className="font-medium text-gray-700 group-hover:text-cyan-700">
              {platform.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};