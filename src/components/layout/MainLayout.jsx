import React, { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';

const NavItem = ({ to, icon, label }) => {
  const navClass = "flex items-center p-3 rounded-lg hover:bg-teal-100 transition-colors w-full text-gray-600";
  const activeClass = "bg-teal-100 text-teal-600 font-semibold";
  
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => `${navClass} ${isActive ? activeClass : ''}`}
    >
      {icon}
      <span className="hidden md:inline-block ml-3">{label}</span>
      <span className="text-xs mt-1 md:hidden">{label}</span>
    </NavLink>
  );
};

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem('sidebar-state') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('sidebar-state', isSidebarOpen);
  }, [isSidebarOpen]);

  const iconClass = "h-6 w-6";

  // This is the array of navigation items that was missing
  const navItems = [
    { to: "/dashboard", label: "Home", icon: <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
    { to: "/ai-checker", label: "AI", icon: <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg> },
    { to: "/hospitals", label: "Hospitals", icon: <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
    { to: "/reminders", label: "Reminders", icon: <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { to: "/reports", label: "Reports", icon: <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 00-4-4H3a2 2 0 00-2 2v4a2 2 0 002 2h2a4 4 0 004-4zM15 17v-2a4 4 0 014-4h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a4 4 0 01-4-4z" /></svg> },
    { to: "/profile", label: "Profile", icon: <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className={`fixed bottom-0 w-full bg-white border-t z-20 transition-transform duration-300 ease-in-out md:border-r md:border-t-0 md:w-64 md:h-screen md:flex md:flex-col md:bottom-auto md:left-0 ${isSidebarOpen ? 'md:translate-x-0' : 'md:-translate-x-full'}`}>
        <div className="p-4 hidden md:flex items-center">
           <h1 className="text-2xl font-bold text-teal-600">MediConnect AI</h1>
        </div>
        <div className="flex justify-around p-2 md:flex-col md:space-y-2 md:p-4">
          {navItems.map(item => <NavItem key={item.to} {...item} />)}
        </div>
      </nav>
      
      <main className={`pb-24 md:pb-0 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'md:ml-64' : 'md:ml-0'}`}>
        <header className="hidden md:flex items-center p-4 bg-white border-b">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-md hover:bg-gray-100">
            <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </header>
        
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;