import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { generateReview } from './services/geminiService';
import { StarRating } from './components/StarRating';
import { FeedbackForm } from './components/FeedbackForm';
import { PlatformSelector } from './components/PlatformSelector';
import { LanguageSelector } from './components/LanguageSelector';
import { SALON_CONFIG, REVIEW_PLATFORMS } from './config/salonData';
import { translations } from './config/translations';

// --- Helper Components defined outside App to prevent re-creation on re-renders ---

interface PillButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

const PillButton: React.FC<PillButtonProps> = ({ label, isSelected, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 ${
      isSelected
        ? 'bg-cyan-600 text-white border-cyan-600 shadow-md'
        : 'bg-white text-gray-700 border-gray-300 hover:bg-cyan-50'
    }`}
  >
    {label}
  </button>
);

interface StepCardProps {
  step: number;
  title: string;
  children: React.ReactNode;
}

const StepCard: React.FC<StepCardProps> = ({ step, title, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg mb-6 w-full ring-1 ring-gray-900/5">
    <h2 className="text-lg font-bold text-cyan-700 mb-4 flex items-center">
      <span className="bg-cyan-100 text-cyan-700 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">
        {step}
      </span>
      {title}
    </h2>
    {children}
  </div>
);


// --- Main App Component ---

type Language = 'ja' | 'en' | 'zh' | 'ko';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ja');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('');
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [generatedReview, setGeneratedReview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isReviewGenerated, setIsReviewGenerated] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  
  const t = translations[language];
  const evaluationTags = Object.keys(t.tags).map(key => t.tags[key as keyof typeof t.tags]);
  
  useEffect(() => {
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('zh')) setLanguage('zh');
    else if (browserLang.startsWith('ko')) setLanguage('ko');
    else if (browserLang.startsWith('en')) setLanguage('en');
    else setLanguage('ja');
  }, []);

  const handleTagToggle = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  const canGenerate = useMemo(() => rating > 0 && selectedTags.length > 0 && !isLoading, [rating, selectedTags, isLoading]);

  const handleGenerateReview = useCallback(async () => {
    if (!canGenerate || !selectedPlatform) return;
    setIsLoading(true);
    setGeneratedReview('');
    setIsReviewGenerated(false);
    
    const platformConfig = REVIEW_PLATFORMS[selectedPlatform as keyof typeof REVIEW_PLATFORMS];
    
    if (rating < platformConfig.minRatingForRedirect) {
      setShowFeedbackForm(true);
      setIsLoading(false);
      return;
    }
    
    try {
      const reviewText = await generateReview({
        rating,
        tags: selectedTags,
        language,
        platform: selectedPlatform
      });
      setGeneratedReview(reviewText);
      setIsReviewGenerated(true);
    } catch (error) {
      console.error(error);
      setGeneratedReview(t.common.error);
    } finally {
      setIsLoading(false);
    }
  }, [canGenerate, rating, selectedTags, selectedPlatform, language, t]);

  const handleCopyReview = useCallback(() => {
    if (!generatedReview) return;
    navigator.clipboard.writeText(generatedReview).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [generatedReview]);
  
  const handleCopyAndRedirect = useCallback(() => {
    if (!generatedReview || !selectedPlatform) return;
    handleCopyReview();
    const platformConfig = REVIEW_PLATFORMS[selectedPlatform as keyof typeof REVIEW_PLATFORMS];
    if (platformConfig.url) {
      setTimeout(() => {
        window.open(platformConfig.url, '_blank', 'noopener,noreferrer');
      }, 500);
    }
  }, [generatedReview, selectedPlatform, handleCopyReview]);
  
  const handlePlatformSelect = useCallback((platformId: string) => {
    setSelectedPlatform(platformId);
    setRating(0);
    setSelectedTags([]);
    setGeneratedReview('');
    setIsReviewGenerated(false);
  }, []);

  return (
    <div className="min-h-screen bg-cyan-50 flex flex-col items-center p-4 sm:p-6">
      <LanguageSelector 
        currentLanguage={language}
        onLanguageChange={setLanguage}
      />
      
      {showFeedbackForm && (
        <FeedbackForm
          language={language}
          rating={rating}
          selectedTags={selectedTags}
          onClose={() => setShowFeedbackForm(false)}
        />
      )}
      
      <header className="text-center my-8 w-full max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 tracking-tight">
          {t.header.title}
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          {t.header.subtitle}
        </p>
        <p className="text-gray-500">
          {t.header.description}
        </p>
      </header>

      <main className="w-full max-w-2xl mx-auto">
        {!selectedPlatform ? (
          <PlatformSelector
            language={language}
            onSelect={handlePlatformSelect}
          />
        ) : (
          <>
            <div className="mb-4">
              <button
                onClick={() => setSelectedPlatform('')}
                className="text-cyan-600 hover:text-cyan-700 text-sm font-medium flex items-center"
              >
                ← {t.common.back}
              </button>
            </div>
            
            <StepCard step={1} title={t.steps.step1.title}>
              <p className="text-sm text-gray-600 mb-4">{t.steps.step1.description}</p>
              <StarRating rating={rating} onRatingChange={setRating} size={12}/>
            </StepCard>

            <StepCard step={2} title={t.steps.step2.title}>
              <p className="text-sm text-gray-600 mb-4">{t.steps.step2.description}</p>
              <div className="flex flex-wrap gap-3 justify-center">
                {evaluationTags.map((tag) => (
                  <PillButton
                    key={tag}
                    label={tag}
                    isSelected={selectedTags.includes(tag)}
                    onClick={() => handleTagToggle(tag)}
                  />
                ))}
              </div>
            </StepCard>

            <StepCard step={3} title={t.steps.step3.title}>
              <button
                onClick={handleGenerateReview}
                disabled={!canGenerate}
                className="w-full mb-4 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
              >
                {isLoading ? t.steps.step3.generating : t.steps.step3.generateButton}
              </button>
              <div className="mt-4 p-4 bg-gray-100 rounded-lg min-h-[120px] text-gray-700 text-sm whitespace-pre-wrap">
                {isLoading ? (
                  <div className="flex justify-center items-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600"></div>
                  </div>
                ) : (
                  generatedReview || t.steps.step3.placeholder
                )}
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleCopyReview}
                  disabled={!isReviewGenerated}
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium transition-colors hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCopied ? t.common.copied : t.steps.step3.copyButton}
                </button>
              </div>
            </StepCard>

            {isReviewGenerated && (
              <div className="my-8 text-center bg-white p-6 rounded-xl shadow-lg">
                <p className="text-teal-700 font-bold mb-2 text-lg">{t.thanks.title}</p>
                <p className="text-sm text-gray-600 mb-4">
                  {t.thanks.description.replace(
                    '{platform}',
                    REVIEW_PLATFORMS[selectedPlatform as keyof typeof REVIEW_PLATFORMS].name
                  )}
                </p>
                <button 
                  onClick={handleCopyAndRedirect}
                  className="w-full max-w-md px-6 py-4 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-500 text-white font-bold text-lg shadow-xl transition-transform duration-200 hover:scale-105"
                >
                  {t.steps.step3.postReview}
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;