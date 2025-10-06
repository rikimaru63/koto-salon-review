import React, { useState, useCallback } from 'react';
import { translations } from '../config/translations';

interface FeedbackFormProps {
  language: 'ja' | 'en' | 'zh' | 'ko';
  rating: number;
  selectedTags: string[];
  onClose: () => void;
}

interface FeedbackData {
  rating: number;
  tags: string[];
  category: string;
  message: string;
  email?: string;
  timestamp: string;
  language: string;
}

export const FeedbackForm: React.FC<FeedbackFormProps> = ({
  language,
  rating,
  selectedTags,
  onClose
}) => {
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  
  const t = translations[language].feedback;
  const common = translations[language].common;
  
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!category || !message.trim()) {
      alert(language === 'ja' ? 'カテゴリとメッセージを入力してください' : 'Please fill in all required fields');
      return;
    }
    
    setIsSending(true);
    
    const feedbackData: FeedbackData = {
      rating,
      tags: selectedTags,
      category,
      message: message.trim(),
      email: !isAnonymous && email ? email : undefined,
      timestamp: new Date().toISOString(),
      language
    };
    
    // LocalStorageに保存
    try {
      const existingFeedbacks = JSON.parse(localStorage.getItem('koto_feedbacks') || '[]');
      existingFeedbacks.push(feedbackData);
      localStorage.setItem('koto_feedbacks', JSON.stringify(existingFeedbacks));
      
      // 管理者用CSVダウンロード機能（URLパラメータでアクセス可能）
      if (window.location.search.includes('admin=true')) {
        downloadFeedbacksAsCSV(existingFeedbacks);
      }
      
      setIsSent(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Failed to save feedback:', error);
      alert(language === 'ja' ? 'エラーが発生しました' : 'An error occurred');
    } finally {
      setIsSending(false);
    }
  }, [category, message, email, isAnonymous, rating, selectedTags, language, onClose]);
  
  const downloadFeedbacksAsCSV = (feedbacks: FeedbackData[]) => {
    const csv = [
      ['Date', 'Rating', 'Category', 'Tags', 'Message', 'Email', 'Language'],
      ...feedbacks.map(f => [
        new Date(f.timestamp).toLocaleDateString('ja-JP'),
        f.rating.toString(),
        f.category,
        f.tags.join(';'),
        f.message.replace(/,/g, '、'),
        f.email || 'Anonymous',
        f.language
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `koto_feedbacks_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };
  
  if (isSent) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-2xl font-bold text-green-600 mb-2">{t.thanks}</h3>
          <p className="text-gray-600">{t.thanksMessage}</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{t.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        
        <p className="text-sm text-gray-600 mb-6">{t.description}</p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              カテゴリ <span className="text-red-500">*</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              required
            >
              <option value="">選択してください</option>
              {Object.entries(t.categories).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              メッセージ <span className="text-red-500">*</span>
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.placeholder}
              className="w-full p-3 border border-gray-300 rounded-lg h-32 resize-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              required
            />
          </div>
          
          <div className="mb-4">
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={isAnonymous}
                  onChange={() => setIsAnonymous(true)}
                  className="mr-2"
                />
                <span className="text-sm">{t.anonymous}</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={!isAnonymous}
                  onChange={() => setIsAnonymous(false)}
                  className="mr-2"
                />
                <span className="text-sm">{t.withContact}</span>
              </label>
            </div>
          </div>
          
          {!isAnonymous && (
            <div className="mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
          )}
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              {common.close}
            </button>
            <button
              type="submit"
              disabled={isSending}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? common.loading : t.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};