'use client';

import { useState } from 'react';
import { ArrowLeft, Trash2, Download, AlertCircle } from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
}

export default function Settings({ onBack }: SettingsProps) {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [userName, setUserName] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('userName') || '';
    }
    return '';
  });

  const handleSaveName = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('userName', userName);
      alert('Name saved successfully!');
    }
  };

  const handleClearAllData = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear();
      setShowClearConfirm(false);
      alert('All data has been cleared!');
      window.location.reload();
    }
  };

  const handleExportData = () => {
    if (typeof window !== 'undefined') {
      const data = {
        studyData: localStorage.getItem('studyData'),
        sleepData: localStorage.getItem('sleepData'),
        habitsData: localStorage.getItem('habitsData'),
        habits: localStorage.getItem('habits'),
        youtubeLectures: localStorage.getItem('youtubeLectures'),
        userName: localStorage.getItem('userName'),
        exportDate: new Date().toISOString()
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `learnnova-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="text-accent-gold mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-accent-gold">Settings</h1>
      </div>

      {/* Profile Section */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Profile</h2>
        <div className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm mb-2 block">Your Name</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-primary-dark text-white px-4 py-3 rounded-lg border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
            />
          </div>
          <button
            onClick={handleSaveName}
            className="w-full bg-accent-gold text-primary-dark py-3 rounded-lg font-semibold hover:bg-accent-lightgold transition-all"
          >
            Save Name
          </button>
        </div>
      </div>

      {/* App Info */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">About Learnnova</h2>
        <div className="space-y-2 text-gray-300 text-sm">
          <p><strong className="text-white">Version:</strong> 1.0.0</p>
          <p><strong className="text-white">Tagline:</strong> Your Smart Study Companion</p>
          <p className="mt-4">
            Learnnova is your all-in-one AI-powered personal assistant designed to help students
            excel in their studies. Track your study time, monitor sleep patterns, build healthy
            habits, and get personalized AI assistance.
          </p>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Data Management</h2>

        <div className="space-y-3">
          <button
            onClick={handleExportData}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Export Data Backup
          </button>

          <button
            onClick={() => setShowClearConfirm(true)}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            Clear All Data
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-4">
          Note: All data is stored locally on your device. Clearing browser data will remove all your progress.
        </p>
      </div>

      {/* Features List */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Features</h2>
        <ul className="space-y-2 text-gray-300 text-sm">
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">✓</span>
            <span>Study time tracking with 7-day progress charts</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">✓</span>
            <span>Pomodoro focus timer (25 minutes)</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">✓</span>
            <span>YouTube lecture manager</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">✓</span>
            <span>Sleep tracking with quality analysis</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">✓</span>
            <span>Custom habit tracking</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">✓</span>
            <span>AI study assistant chatbot</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">✓</span>
            <span>Offline support with local storage</span>
          </li>
        </ul>
      </div>

      {/* Clear Data Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50">
          <div className="bg-primary-blue border border-accent-gold rounded-2xl p-6 max-w-sm w-full">
            <div className="flex items-center justify-center mb-4">
              <AlertCircle className="w-12 h-12 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-white text-center mb-2">
              Clear All Data?
            </h3>
            <p className="text-gray-300 text-center mb-6">
              This will permanently delete all your study data, sleep records, habits, and settings. This action cannot be undone!
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAllData}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-all"
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
