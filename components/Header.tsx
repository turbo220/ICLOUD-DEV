import React from 'react';
import { PriceIcon } from './icons/PriceIcon';
import { TelegramIcon } from './icons/TelegramIcon';
import { useAuth } from '../contexts/AuthContext';
import { UserIcon } from './icons/UserIcon';
import { LogoutIcon } from './icons/LogoutIcon';
import { useTheme } from '../contexts/ThemeContext';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { UsersIcon } from './icons/UsersIcon';
import { DashboardIcon } from './icons/DashboardIcon';


interface HeaderProps {
  onShowPrices: () => void;
  currentView: 'dashboard' | 'members';
  onNavigate: (view: 'dashboard' | 'members') => void;
}

const NavButton: React.FC<{
  onClick: () => void;
  isActive: boolean;
  icon: React.ReactNode;
  label: string;
  ariaLabel: string;
}> = ({ onClick, isActive, icon, label, ariaLabel }) => {
  const activeClasses = 'bg-cyan-500 text-white';
  const inactiveClasses = 'text-slate-700 dark:text-white bg-slate-200 dark:bg-slate-700 hover:bg-cyan-500 hover:text-white dark:hover:bg-cyan-500';
  
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
      aria-label={ariaLabel}
      aria-current={isActive ? 'page' : undefined}
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
    </button>
  );
};


export const Header: React.FC<HeaderProps> = ({ onShowPrices, currentView, onNavigate }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-200 dark:border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <svg className="w-8 h-8 text-cyan-500 dark:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
              iCloud Service <span className="text-cyan-500 dark:text-cyan-400">Dashboard</span>
            </h1>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            {user && (
              <>
                <div className="flex items-center space-x-2">
                    <UserIcon />
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300 hidden sm:block">Welcome, {user.username}</span>
                </div>
                
                {user.role === 'admin' && (
                  <div className="hidden sm:flex items-center bg-slate-200 dark:bg-slate-700 rounded-md p-1 space-x-1">
                     <NavButton onClick={() => onNavigate('dashboard')} isActive={currentView === 'dashboard'} icon={<DashboardIcon />} label="Dashboard" ariaLabel="Go to dashboard"/>
                     <NavButton onClick={() => onNavigate('members')} isActive={currentView === 'members'} icon={<UsersIcon />} label="Members" ariaLabel="Go to members page"/>
                  </div>
                )}

                <NavButton onClick={onShowPrices} isActive={false} icon={<PriceIcon className="w-4 h-4" />} label="Price List" ariaLabel="Show price list"/>
                 
                <a
                  href="https://t.me/Dev_Unlocker_service"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-white bg-slate-200 dark:bg-slate-700 rounded-md hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 transition-colors duration-200"
                  aria-label="Open Telegram channel"
                >
                  <TelegramIcon className="w-4 h-4" />
                   <span className="hidden md:inline">Telegram</span>
                </a>
                <button
                  onClick={toggleTheme}
                  className="flex items-center justify-center w-10 h-10 text-slate-600 dark:text-slate-300 bg-slate-200 dark:bg-slate-700 rounded-md hover:bg-yellow-400 dark:hover:bg-yellow-400 hover:text-white dark:hover:text-slate-900 transition-colors duration-200"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </button>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-white hover:bg-slate-700 dark:hover:bg-slate-700 rounded-md transition-colors duration-200"
                  aria-label="Logout"
                >
                  <LogoutIcon />
                   <span className="hidden md:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};