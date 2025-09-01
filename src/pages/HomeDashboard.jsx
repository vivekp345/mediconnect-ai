import React from 'react';
import { Link } from 'react-router-dom'; // <-- 1. Import the Link component

// 2. The FeatureCard component itself doesn't need to change
const FeatureCard = ({ title, description, icon, color }) => (
  <div className="bg-white p-4 rounded-xl shadow-md flex items-center space-x-4 cursor-pointer hover:shadow-lg transition-shadow duration-300 h-full">
    <div className={`p-3 rounded-full ${color}`}>
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  </div>
);

const HomeDashboard = () => {
  const iconClass = "h-7 w-7 text-white";

  return (
    <div className="min-h-full bg-cyan-50/50 p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Hi Vivek 👋,
        </h1>
        <p className="text-lg text-gray-600">how can we help today?</p>
      </header>

      <div className="relative mb-8">
        <input
          type="text"
          placeholder="Search symptoms, hospitals..."
          className="w-full pl-12 pr-4 py-4 bg-white rounded-lg shadow-sm border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </div>

      {/* 3. Wrap each card with a <Link> and provide the 'to' path */}
      <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-2 md:gap-4">
        
        <Link to="/ai-checker">
          <FeatureCard 
            title="AI Symptom Checker" 
            description="Describe your health issue" 
            color="bg-blue-400"
            icon={<svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>} 
          />
        </Link>
        
        <Link to="/hospitals">
          <FeatureCard 
            title="Nearby Hospitals" 
            description="Find hospitals near you" 
            color="bg-green-400"
            icon={<svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
          />
        </Link>
        
        <Link to="/reminders">
          <FeatureCard 
            title="Medicine Reminders" 
            description="Set daily pill reminders"
            color="bg-orange-400"
            icon={<svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />
        </Link>
        
        <Link to="/reports">
          <FeatureCard 
            title="Reports & Insights" 
            description="Track vitals & lab reports"
            color="bg-purple-400"
            icon={<svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
          />
        </Link>

      </div>
    </div>
  );
};

export default HomeDashboard;