import React, { useState } from 'react';

// A reusable component for the result cards
const ResultCard = ({ title, items, icon }) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
    <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-2">
      <span className="mr-2 text-xl">{icon}</span> {title}
    </h3>
    <ul className="list-disc list-inside text-gray-600 space-y-1">
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  </div>
);

const SymptomCheckerPage = () => {
  const [symptoms, setSymptoms] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheckSymptoms = (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return; // Don't submit if input is empty

    setIsLoading(true);
    setResult(null);

    // Simulate AI API call with a 2-second delay
    setTimeout(() => {
      setResult({
        possibleCauses: ['Viral fever (common cold/flu)', 'Dehydration', 'Seasonal allergy'],
        precautions: ['Rest and drink warm fluids', 'Keep fever in check with a thermometer', 'Isolate if fever and cough are severe'],
        dietTips: ['Warm soups, dal, khichdi', 'Plenty of water, ORS', 'Avoid oily/spicy food'],
        remedies: ['Steam inhalation 1-2 times/day', 'Ginger-tulsi tea with honey', 'Salt-water gargle'],
        recommendation: 'See a General Physician if fever persists over 3 days, or if you experience severe breathlessness, chest pain, or dehydration.',
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">AI Symptom Checker</h1>
      <p className="text-gray-500 mb-6">Describe your problem in your own words. We'll guide you simply.</p>

      {/* Symptom Input Form */}
      <form onSubmit={handleCheckSymptoms} className="bg-white p-4 rounded-lg shadow-md mb-8">
        <div className="relative">
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="w-full h-32 p-3 border-2 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
            placeholder="Example: Fever for 2 days, dry cough, body pain. No allergies."
          ></textarea>
          <button type="button" className="absolute bottom-3 right-3 flex items-center px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
            <svg className="h-5 w-5 text-gray-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            Speak
          </button>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-4 py-3 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600 disabled:bg-teal-300 transition-colors"
        >
          {isLoading ? 'Analyzing...' : 'Check Symptoms'}
        </button>
      </form>

      {/* Results Section */}
      {result && (
        <div className="space-y-4">
          <ResultCard title="Possible Causes" icon="🤔" items={result.possibleCauses} />
          <ResultCard title="Basic Precautions" icon="✅" items={result.precautions} />
          <ResultCard title="Diet Tips" icon="🥗" items={result.dietTips} />
          <ResultCard title="Natural Remedies" icon="🌿" items={result.remedies} />
          
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg">
            <h3 className="font-bold mb-1">Doctor Recommendation</h3>
            <p>{result.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomCheckerPage;