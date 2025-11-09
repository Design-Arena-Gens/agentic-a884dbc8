'use client';

import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import StudyManager from './components/StudyManager';
import SleepTracker from './components/SleepTracker';
import HabitsTracker from './components/HabitsTracker';
import AIChatbot from './components/AIChatbot';
import Settings from './components/Settings';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  useEffect(() => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentScreen} />;
      case 'study':
        return <StudyManager onBack={() => setCurrentScreen('dashboard')} />;
      case 'sleep':
        return <SleepTracker onBack={() => setCurrentScreen('dashboard')} />;
      case 'habits':
        return <HabitsTracker onBack={() => setCurrentScreen('dashboard')} />;
      case 'chat':
        return <AIChatbot onBack={() => setCurrentScreen('dashboard')} />;
      case 'settings':
        return <Settings onBack={() => setCurrentScreen('dashboard')} />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-dark via-primary-blue to-primary-light">
      {renderScreen()}
    </div>
  );
}
