'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Moon, CheckSquare, MessageCircle, Settings as SettingsIcon } from 'lucide-react';
import { getStudyData, getSleepData, getHabitsData } from '../utils/storage';

interface DashboardProps {
  onNavigate: (screen: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [studyProgress, setStudyProgress] = useState(0);
  const [sleepProgress, setSleepProgress] = useState(0);
  const [habitsProgress, setHabitsProgress] = useState(0);
  const [todayStudyHours, setTodayStudyHours] = useState(0);
  const [todaySleepHours, setTodaySleepHours] = useState(0);
  const [completedHabits, setCompletedHabits] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const today = new Date().toDateString();

    // Study data
    const studyData = getStudyData();
    const todayStudy = studyData.find(d => d.date === today);
    const studyHours = todayStudy ? todayStudy.hours : 0;
    setTodayStudyHours(studyHours);
    setStudyProgress(Math.min((studyHours / 8) * 100, 100));

    // Sleep data
    const sleepData = getSleepData();
    const todaySleep = sleepData.find(d => d.date === today);
    const sleepHours = todaySleep ? todaySleep.hours : 0;
    setTodaySleepHours(sleepHours);
    setSleepProgress(Math.min((sleepHours / 8) * 100, 100));

    // Habits data
    const habitsData = getHabitsData();
    const todayHabits = habitsData.filter(h => h.date === today && h.completed);
    const totalHabits = habitsData.filter(h => h.date === today).length || 1;
    setCompletedHabits(todayHabits.length);
    setHabitsProgress((todayHabits.length / totalHabits) * 100);
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-accent-gold mb-2">Learnnova</h1>
        <p className="text-accent-lightgold text-sm">Your Smart Study Companion</p>
      </div>

      {/* Daily Summary Card */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-xl font-semibold text-accent-gold mb-4">Today's Summary</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-white">{todayStudyHours.toFixed(1)}</p>
            <p className="text-xs text-gray-300">Study Hours</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white">{todaySleepHours.toFixed(1)}</p>
            <p className="text-xs text-gray-300">Sleep Hours</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white">{completedHabits}</p>
            <p className="text-xs text-gray-300">Habits Done</p>
          </div>
        </div>
      </div>

      {/* Progress Circles */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <CircularProgress
          percentage={studyProgress}
          label="Study"
          color="text-blue-400"
        />
        <CircularProgress
          percentage={sleepProgress}
          label="Sleep"
          color="text-purple-400"
        />
        <CircularProgress
          percentage={habitsProgress}
          label="Habits"
          color="text-green-400"
        />
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <ActionButton
          icon={<BookOpen className="w-8 h-8" />}
          label="Study"
          onClick={() => onNavigate('study')}
        />
        <ActionButton
          icon={<Moon className="w-8 h-8" />}
          label="Sleep"
          onClick={() => onNavigate('sleep')}
        />
        <ActionButton
          icon={<CheckSquare className="w-8 h-8" />}
          label="Habits"
          onClick={() => onNavigate('habits')}
        />
        <ActionButton
          icon={<MessageCircle className="w-8 h-8" />}
          label="AI Chat"
          onClick={() => onNavigate('chat')}
        />
      </div>

      {/* Settings Button */}
      <button
        onClick={() => onNavigate('settings')}
        className="fixed bottom-6 right-6 bg-accent-gold text-primary-dark p-4 rounded-full shadow-lg hover:bg-accent-lightgold transition-all"
      >
        <SettingsIcon className="w-6 h-6" />
      </button>
    </div>
  );
}

function CircularProgress({ percentage, label, color }: { percentage: number; label: string; color: string }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="transform -rotate-90 w-24 h-24">
          <circle
            cx="48"
            cy="48"
            r="45"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="48"
            cy="48"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`${color} transition-all duration-500`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold">{Math.round(percentage)}%</span>
        </div>
      </div>
      <p className="text-sm mt-2 text-gray-300">{label}</p>
    </div>
  );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-primary-blue/70 backdrop-blur-sm border border-accent-gold/30 rounded-xl p-6 flex flex-col items-center justify-center hover:bg-primary-light/70 transition-all hover:scale-105 active:scale-95"
    >
      <div className="text-accent-gold mb-2">{icon}</div>
      <span className="text-white font-semibold">{label}</span>
    </button>
  );
}
