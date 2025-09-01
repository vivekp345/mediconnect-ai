import React from 'react';
import { useNavigate } from 'react-router-dom';

const languages = [
  { name: 'English', native: 'English', code: 'en' },
  { name: 'Hindi', native: 'हिन्दी', code: 'hi' },
  { name: 'Telugu', native: 'తెలుగు', code: 'te' },
  { name: 'Tamil', native: 'தமிழ்', code: 'ta' },
];

const LanguageSelect = () => {
  const navigate = useNavigate();

  const handleLanguageSelect = (langCode) => {
    navigate('/auth');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md p-6 sm:p-8 space-y-4 bg-white rounded-2xl shadow-lg">
        <div className="text-center">
          <h2 className="text-xl font-semibold">Select Your Language</h2>
          <p className="text-sm text-gray-500">Choose a language for an easier, clearer experience.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-4">
          {languages.map((lang) => (
            <button key={lang.code} onClick={() => handleLanguageSelect(lang.code)} className="flex items-center p-3 text-left bg-cyan-50/50 rounded-lg hover:bg-cyan-100 transition-colors">
              <span className="mr-3 text-teal-600 text-xl font-bold">A</span>
              <div>
                <p className="font-semibold text-gray-800">{lang.native}</p>
                <p className="text-xs text-gray-500">{lang.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelect;