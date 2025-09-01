import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import SplashScreen from './pages/SplashScreen';
import LanguageSelect from './pages/LanguageSelect';
import AuthPage from './pages/AuthPage';
import HomeDashboard from './pages/HomeDashboard';
import SymptomCheckerPage from './pages/SymptomCheckerPage';
import ReminderPage from './pages/ReminderPage';
import HospitalsPage from './pages/HospitalsPage';
import ReportsPage from './pages/ReportsPage';
import ProfilePage from './pages/ProfilePage'; 

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<SplashScreen />} />

    
      <Route path="/language" element={<LanguageSelect />} />
      <Route path="/auth" element={<AuthPage />} />

     
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<HomeDashboard />} />
        <Route path="/ai-checker" element={<SymptomCheckerPage />} />
        <Route path="/hospitals" element={<HospitalsPage />} />
        <Route path="/reminders" element={<ReminderPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;