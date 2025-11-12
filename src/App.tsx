import { useState, useEffect } from 'react';
import { GraduationCap, Building2, Wallet, ShieldCheck, Home, ArrowRight, Shield, Activity, LogOut, User } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthPage from './components/auth/AuthPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LandingPage from './components/LandingPage';
import InstitutionDashboard from './components/InstitutionDashboard';
import StudentWallet from './components/StudentWallet';
import VerificationPortal from './components/VerificationPortal';
import AdminPanel from './components/AdminPanel';
import OperationsDashboard from './components/OperationsDashboard';
import { PageView } from './types/credential';

function AppContent() {
  const { user, profile, signOut, loading } = useAuth();
  const [currentView, setCurrentView] = useState<PageView>('landing');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return <AuthPage />;
  }

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('verify')) {
      setCurrentView('verify');
    }
  }, []);

  if (currentView === 'landing') {
    return <LandingPage onGetStarted={() => setCurrentView('selection')} />;
  }

  if (currentView === 'operations') {
    return <OperationsDashboard onBack={() => setCurrentView('selection')} />;
  }

  if (currentView === 'selection') {
    const getRoleBasedPortals = () => {
      const portals = [];

      if (profile.role === 'admin') {
        portals.push(
          { view: 'operations' as PageView, icon: Activity, color: 'cyan', label: 'Operations' },
          { view: 'admin' as PageView, icon: Shield, color: 'orange', label: 'Admin' }
        );
      }

      if (profile.role === 'institution' || profile.role === 'admin') {
        portals.push({ view: 'institution' as PageView, icon: Building2, color: 'blue', label: 'Institution' });
      }

      if (profile.role === 'student' || profile.role === 'admin') {
        portals.push({ view: 'student' as PageView, icon: Wallet, color: 'green', label: 'Student' });
      }

      if (profile.role === 'verifier' || profile.role === 'admin') {
        portals.push({ view: 'verify' as PageView, icon: ShieldCheck, color: 'purple', label: 'Verifier' });
      }

      return portals;
    };

    const portals = getRoleBasedPortals();

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50 flex items-center justify-center">
        <div className="max-w-7xl w-full px-4">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <GraduationCap className="w-16 h-16 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome, {profile.full_name || profile.email}</h1>
            <p className="text-xl text-gray-600">Choose your portal</p>
            <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 rounded-full">
              <User className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900 capitalize">{profile.role}</span>
            </div>
          </div>

          <div className={`grid gap-6 ${portals.length === 1 ? 'max-w-md mx-auto' : portals.length === 2 ? 'md:grid-cols-2 max-w-2xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
            {portals.map((portal) => {
              const colorMap: { [key: string]: { bg: string; hover: string; text: string } } = {
                cyan: { bg: 'bg-cyan-100', hover: 'hover:border-cyan-500 group-hover:bg-cyan-600', text: 'text-cyan-600 group-hover:text-white' },
                orange: { bg: 'bg-orange-100', hover: 'hover:border-orange-500 group-hover:bg-orange-600', text: 'text-orange-600 group-hover:text-white' },
                blue: { bg: 'bg-blue-100', hover: 'hover:border-blue-500 group-hover:bg-blue-600', text: 'text-blue-600 group-hover:text-white' },
                green: { bg: 'bg-green-100', hover: 'hover:border-green-500 group-hover:bg-green-600', text: 'text-green-600 group-hover:text-white' },
                purple: { bg: 'bg-purple-100', hover: 'hover:border-purple-500 group-hover:bg-purple-600', text: 'text-purple-600 group-hover:text-white' },
              };
              const colors = colorMap[portal.color];
              const Icon = portal.icon;

              return (
                <button
                  key={portal.view}
                  onClick={() => setCurrentView(portal.view)}
                  className={`group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent ${colors.hover} hover:-translate-y-1`}
                >
                  <div className={`w-16 h-16 ${colors.bg} rounded-xl flex items-center justify-center mx-auto mb-6 transition-colors ${colors.hover}`}>
                    <Icon className={`w-8 h-8 ${colors.text} transition-colors`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{portal.label}</h3>
                  <div className={`flex items-center justify-center ${colors.text.split(' ')[0]} font-semibold`}>
                    Access Portal
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="text-center mt-12 space-y-4">
            <button
              onClick={signOut}
              className="text-red-600 hover:text-red-700 font-medium flex items-center justify-center mx-auto"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentView('selection')}>
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">
                Academic Credentials
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-gray-100 rounded-full">
                <User className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700 capitalize">{profile.role}</span>
              </div>
              <button
                onClick={signOut}
                className="text-gray-600 hover:text-red-600 transition-colors flex items-center"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'operations' && (
          <ProtectedRoute allowedRoles={['admin']}>
            <OperationsDashboard />
          </ProtectedRoute>
        )}
        {currentView === 'admin' && (
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminPanel />
          </ProtectedRoute>
        )}
        {currentView === 'institution' && (
          <ProtectedRoute allowedRoles={['institution', 'admin']} requireApproval={true}>
            <InstitutionDashboard />
          </ProtectedRoute>
        )}
        {currentView === 'student' && (
          <ProtectedRoute allowedRoles={['student', 'admin']}>
            <StudentWallet />
          </ProtectedRoute>
        )}
        {currentView === 'verify' && (
          <ProtectedRoute allowedRoles={['verifier', 'admin']}>
            <VerificationPortal />
          </ProtectedRoute>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              Blockchain-Based Academic Credentials Platform
            </p>
            <p className="text-xs text-gray-500">
              Powered by Ethereum Sepolia, IPFS, and Soulbound Tokens
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
