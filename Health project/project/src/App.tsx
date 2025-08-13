import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginForm } from './components/auth/LoginForm';
import { SignupForm } from './components/auth/SignupForm';
import { ForgotPasswordForm } from './components/auth/ForgotPasswordForm';
import { PatientDashboard } from './components/dashboard/PatientDashboard';
import { DoctorDashboard } from './components/dashboard/DoctorDashboard';
import { ChatSystem } from './components/chat/ChatSystem';
import { LandingPage } from './components/landing/LandingPage';
import { LogOut } from 'lucide-react';

type AuthView = 'landing' | 'login' | 'signup' | 'forgot-password';
type AppView = 'dashboard' | 'chat';

const AppContent: React.FC = () => {
  const [authView, setAuthView] = useState<AuthView>('landing');
  const [appView, setAppView] = useState<AppView>('dashboard');
  const { user, logout, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    switch (authView) {
      case 'landing':
        return <LandingPage onGetStarted={() => setAuthView('login')} />;
      case 'login':
        return (
          <LoginForm
            onSwitchToSignup={() => setAuthView('signup')}
            onForgotPassword={() => setAuthView('forgot-password')}
          />
        );
      case 'signup':
        return <SignupForm onSwitchToLogin={() => setAuthView('login')} />;
      case 'forgot-password':
        return <ForgotPasswordForm onBackToLogin={() => setAuthView('login')} />;
      default:
        return <LandingPage onGetStarted={() => setAuthView('login')} />;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-gray-900">HealthCare</h1>
              
              <div className="flex space-x-4">
                <button
                  onClick={() => setAppView('dashboard')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    appView === 'dashboard'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setAppView('chat')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    appView === 'chat'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  Chat
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <span className="font-medium text-gray-900">{user.name}</span>
                <span className="text-gray-500 ml-2 capitalize">({user.role})</span>
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      {appView === 'dashboard' && (
        <>
          {user.role === 'patient' ? (
            <PatientDashboard />
          ) : (
            <DoctorDashboard />
          )}
        </>
      )}

      {appView === 'chat' && (
        <ChatSystem
          recipientId={user.role === 'patient' ? '2' : '1'}
          recipientName={user.role === 'patient' ? 'Dr. Sarah Smith' : 'John Doe'}
          recipientRole={user.role === 'patient' ? 'doctor' : 'patient'}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;