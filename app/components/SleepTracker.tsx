'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getSleepData, saveSleepData } from '../utils/storage';

interface SleepTrackerProps {
  onBack: () => void;
}

export default function SleepTracker({ onBack }: SleepTrackerProps) {
  const [sleepTime, setSleepTime] = useState('');
  const [wakeTime, setWakeTime] = useState('');
  const [totalHours, setTotalHours] = useState<number | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    loadSleepData();
  }, []);

  useEffect(() => {
    if (sleepTime && wakeTime) {
      calculateSleepHours();
    }
  }, [sleepTime, wakeTime]);

  const loadSleepData = () => {
    const data = getSleepData();
    const last7Days = data.slice(-7).map(d => ({
      date: new Date(d.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
      hours: d.hours
    }));
    setChartData(last7Days);
  };

  const calculateSleepHours = () => {
    const sleep = new Date(`2000-01-01T${sleepTime}`);
    let wake = new Date(`2000-01-01T${wakeTime}`);

    // If wake time is before sleep time, it means next day
    if (wake < sleep) {
      wake = new Date(`2000-01-02T${wakeTime}`);
    }

    const diff = wake.getTime() - sleep.getTime();
    const hours = diff / (1000 * 60 * 60);
    setTotalHours(hours);
  };

  const handleSaveSleep = () => {
    if (!sleepTime || !wakeTime || totalHours === null) return;

    const today = new Date().toDateString();
    const sleepData = getSleepData();
    const existingIndex = sleepData.findIndex(d => d.date === today);

    if (existingIndex >= 0) {
      sleepData[existingIndex].hours = totalHours;
      sleepData[existingIndex].sleepTime = sleepTime;
      sleepData[existingIndex].wakeTime = wakeTime;
    } else {
      sleepData.push({ date: today, hours: totalHours, sleepTime, wakeTime });
    }

    saveSleepData(sleepData);
    setSleepTime('');
    setWakeTime('');
    setTotalHours(null);
    loadSleepData();
  };

  const getSleepQuality = (hours: number) => {
    if (hours >= 7 && hours <= 9) return { text: 'Excellent', color: 'text-green-400' };
    if (hours >= 6 && hours < 7) return { text: 'Good', color: 'text-blue-400' };
    if (hours >= 5 && hours < 6) return { text: 'Fair', color: 'text-yellow-400' };
    return { text: 'Poor', color: 'text-red-400' };
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="text-accent-gold mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-accent-gold">Sleep Tracker</h1>
      </div>

      {/* Sleep Time Input */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Log Sleep</h2>

        <div className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm mb-2 block">Sleep Time</label>
            <input
              type="time"
              value={sleepTime}
              onChange={(e) => setSleepTime(e.target.value)}
              className="w-full bg-primary-dark text-white px-4 py-3 rounded-lg border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm mb-2 block">Wake Time</label>
            <input
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
              className="w-full bg-primary-dark text-white px-4 py-3 rounded-lg border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
            />
          </div>

          {totalHours !== null && (
            <div className="bg-primary-dark/50 rounded-lg p-4 text-center">
              <p className="text-gray-300 text-sm mb-1">Total Sleep</p>
              <p className="text-3xl font-bold text-accent-gold mb-2">
                {totalHours.toFixed(1)} hours
              </p>
              <p className={`text-sm font-semibold ${getSleepQuality(totalHours).color}`}>
                {getSleepQuality(totalHours).text}
              </p>
            </div>
          )}

          <button
            onClick={handleSaveSleep}
            className="w-full bg-accent-gold text-primary-dark py-3 rounded-lg font-semibold hover:bg-accent-lightgold transition-all"
          >
            Save Sleep Data
          </button>
        </div>
      </div>

      {/* 7-Day Sleep Chart */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">7-Day Sleep History</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="date" stroke="#FFD700" style={{ fontSize: '12px' }} />
            <YAxis stroke="#FFD700" style={{ fontSize: '12px' }} domain={[0, 12]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1E3A5F', border: '1px solid #FFD700', borderRadius: '8px' }}
              labelStyle={{ color: '#FFD700' }}
            />
            <Bar dataKey="hours" fill="#FFD700" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 text-center text-sm text-gray-400">
          Recommended: 7-9 hours per night
        </div>
      </div>

      {/* Sleep Tips */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Sleep Tips</h2>
        <ul className="space-y-2 text-gray-300 text-sm">
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">•</span>
            <span>Maintain a consistent sleep schedule</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">•</span>
            <span>Avoid screens 1 hour before bed</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">•</span>
            <span>Keep your bedroom cool and dark</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">•</span>
            <span>Avoid caffeine after 2 PM</span>
          </li>
          <li className="flex items-start">
            <span className="text-accent-gold mr-2">•</span>
            <span>Exercise regularly, but not before bed</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
