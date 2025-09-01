import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileItem = ({ icon, title, children }) => (
  <div className="flex items-center justify-between py-4 border-b">
    <div className="flex items-center">
      <span className="text-gray-500 mr-4">{icon}</span>
      <span className="text-gray-700 font-medium">{title}</span>
    </div>
    <div>{children}</div>
  </div>
);

const ProfilePage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, you'd clear authentication tokens here
    console.log('User logged out');
    navigate('/auth');
  };

  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Profile & Settings</h1>

      {/* User Info Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-teal-500 flex items-center justify-center text-white text-2xl font-bold">
            V
          </div>
          <div>
            <h2 className="text-xl font-semibold">Vivek Sharma</h2>
            <p className="text-gray-500">vivek@example.com</p>
          </div>
        </div>
      </div>

      {/* Settings Section */}
      <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200">
        <ProfileItem
          icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m4 13-4-4m0 0l4-4m-4 4h12" /></svg>}
          title="Language"
        >
          <span className="text-gray-500">English</span>
        </ProfileItem>
        
        <ProfileItem
          icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>}
          title="Notifications"
        >
          <span className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
            <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
            <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
          </span>
        </ProfileItem>
      </div>
      
      {/* Logout Button */}
      <div className="mt-8">
        <button 
          onClick={handleLogout}
          className="w-full py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
        >
          Log Out
        </button>
      </div>

    </div>
  );
};

export default ProfilePage;