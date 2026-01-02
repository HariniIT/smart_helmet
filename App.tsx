
import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AlertProvider } from './context/AlertContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Settings from './pages/Settings';
import History from './pages/History';
import UserDashboard from './pages/UserDashboard';
import HospitalDashboard from './pages/HospitalDashboard';
import AmbulanceDashboard from './pages/AmbulanceDashboard';
import PoliceDashboard from './pages/PoliceDashboard';
import ExtraPages from './pages/ExtraPages';

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    if (currentPage === 'signup') return <Signup onNavigate={setCurrentPage} />;
    return <Login onNavigate={setCurrentPage} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={setCurrentPage} />;
      case 'settings': return <Settings />;
      case 'history': return <History />;
      case 'user-dashboard': return <UserDashboard />;
      case 'hospital-dashboard': return <HospitalDashboard />;
      case 'ambulance-dashboard': return <AmbulanceDashboard />;
      case 'police-dashboard': return <PoliceDashboard />;
      case 'profile': return <ExtraPages type="profile" />;
      case 'feedback': return <ExtraPages type="feedback" />;
      case 'help': return <ExtraPages type="help" />;
      case 'privacy': return <ExtraPages type="privacy" />;
      case 'terms': return <ExtraPages type="terms" />;
      case 'security': return <ExtraPages type="security" />;
      default: return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="flex">
        <Sidebar isOpen={isSidebarOpen} onNavigate={setCurrentPage} activePage={currentPage} onClose={() => setIsSidebarOpen(false)} />
        <main className="flex-1 p-4 md:p-8 transition-all duration-300">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AlertProvider>
        <AppContent />
      </AlertProvider>
    </AuthProvider>
  );
};

export default App;
