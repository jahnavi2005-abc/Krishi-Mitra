import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';
import AuthPage from './pages/AuthPage';
import OnboardingTour from './components/OnboardingTour';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import { authService } from './services/api';
import { getStoredTheme, applyTheme } from './services/theme';

export default function App() {
  const [page, setPage]       = useState('landing');
  const [user, setUser]       = useState(null);
  const [language, setLanguage] = useState('en');
  const [showTour, setShowTour] = useState(false);

  useEffect(() => {
    // Apply saved theme on startup
    applyTheme(getStoredTheme());

    // Check stored user
    const storedUser  = localStorage.getItem('agri_user');
    const storedToken = localStorage.getItem('agri_token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setPage('chat');
    }
  }, []);

  const handleGuestLogin = async () => {
    try {
      const res = await authService.guest();
      localStorage.setItem('agri_token', res.data.token);
      localStorage.setItem('agri_user', JSON.stringify(res.data.user));
      setUser(res.data.user);
    } catch {
      const guestUser = { id: 'guest_local', name: 'Guest Farmer', language, isGuest: true };
      setUser(guestUser);
    }
    setPage('chat');
    setShowTour(true);
  };

  const handleAuth = (userData, token) => {
    localStorage.setItem('agri_token', token);
    localStorage.setItem('agri_user', JSON.stringify(userData));
    setUser(userData);
    setPage('chat');
    setShowTour(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('agri_token');
    localStorage.removeItem('agri_user');
    setUser(null);
    setPage('landing');
  };

  return (
    <>
      {page === 'landing' && (
        <LandingPage language={language} setLanguage={setLanguage}
          onGuestLogin={handleGuestLogin} onAuthPage={() => setPage('auth')} />
      )}
      {page === 'auth' && (
        <AuthPage language={language} onAuth={handleAuth} onBack={() => setPage('landing')} />
      )}
      {page === 'chat' && (
        <ChatPage user={user} language={language} setLanguage={setLanguage} onLogout={handleLogout} />
      )}

      {/* Global components */}
      {page === 'chat' && showTour && (
        <OnboardingTour language={language} onComplete={() => setShowTour(false)} />
      )}
      <PWAInstallPrompt language={language} />
    </>
  );
}
