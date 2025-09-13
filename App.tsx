import React from 'react';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { PriceListModal } from './components/PriceListModal';
import { DEVICE_PRICES } from './constants';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Auth } from './components/Auth';
import { ThemeProvider } from './contexts/ThemeContext';
import { MembersPage } from './components/MembersPage';
import { NotificationProvider } from './contexts/NotificationContext';
import { Notification } from './components/Notification';

type View = 'dashboard' | 'members';

const AppContent: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [currentView, setCurrentView] = React.useState<View>('dashboard');
  const { user } = useAuth();

  const openModal = React.useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = React.useCallback(() => {
    setIsModalOpen(false);
  }, []);

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen font-sans">
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900">
        <Header 
          onShowPrices={openModal} 
          currentView={currentView}
          onNavigate={setCurrentView}
        />
        <main className="container mx-auto p-4 sm:p-6 lg:p-8">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'members' && <MembersPage />}
        </main>
        <PriceListModal 
          isOpen={isModalOpen} 
          onClose={closeModal} 
          devicePrices={DEVICE_PRICES} 
        />
        <Notification />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;