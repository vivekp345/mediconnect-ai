import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/language');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-cyan-50">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg text-center">
        <div className="inline-block p-4 bg-teal-100 rounded-full">
          <svg className="w-12 h-12 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-800">MediConnect AI</h1>
        <div className="pt-4">
          <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
            <div className="bg-teal-400 h-1.5 rounded-full animate-pulse" style={{ width: '45%' }}></div>
          </div>
          <p className="text-sm text-gray-500">Preparing your experience...</p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;