'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Play, Pause, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getStudyData, saveStudyData, getYoutubeLectures, saveYoutubeLectures } from '../utils/storage';

interface StudyManagerProps {
  onBack: () => void;
}

export default function StudyManager({ onBack }: StudyManagerProps) {
  const [studyTime, setStudyTime] = useState('');
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);
  const [lectures, setLectures] = useState<any[]>([]);
  const [newLectureTitle, setNewLectureTitle] = useState('');
  const [newLectureUrl, setNewLectureUrl] = useState('');

  useEffect(() => {
    loadStudyData();
    loadLectures();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        if (timerSeconds === 0) {
          if (timerMinutes === 0) {
            setIsTimerRunning(false);
            playNotificationSound();
          } else {
            setTimerMinutes(timerMinutes - 1);
            setTimerSeconds(59);
          }
        } else {
          setTimerSeconds(timerSeconds - 1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerMinutes, timerSeconds]);

  const playNotificationSound = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjGH0fPTgjMGHm7A7+OZURE=');
    audio.play().catch(() => {});
  };

  const loadStudyData = () => {
    const data = getStudyData();
    const last7Days = data.slice(-7).map(d => ({
      date: new Date(d.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
      hours: d.hours
    }));
    setChartData(last7Days);
  };

  const loadLectures = () => {
    const lectureData = getYoutubeLectures();
    setLectures(lectureData);
  };

  const handleSaveTime = () => {
    if (!studyTime || parseFloat(studyTime) <= 0) return;

    const today = new Date().toDateString();
    const studyData = getStudyData();
    const existingIndex = studyData.findIndex(d => d.date === today);

    const hours = parseFloat(studyTime);

    if (existingIndex >= 0) {
      studyData[existingIndex].hours += hours;
    } else {
      studyData.push({ date: today, hours });
    }

    saveStudyData(studyData);
    setStudyTime('');
    loadStudyData();
  };

  const handleAddLecture = () => {
    if (!newLectureTitle || !newLectureUrl) return;

    const newLecture = {
      id: Date.now(),
      title: newLectureTitle,
      url: newLectureUrl
    };

    const updated = [...lectures, newLecture];
    saveYoutubeLectures(updated);
    setLectures(updated);
    setNewLectureTitle('');
    setNewLectureUrl('');
  };

  const handleDeleteLecture = (id: number) => {
    const updated = lectures.filter(l => l.id !== id);
    saveYoutubeLectures(updated);
    setLectures(updated);
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerMinutes(25);
    setTimerSeconds(0);
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="text-accent-gold mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-accent-gold">Study Manager</h1>
      </div>

      {/* Study Time Input */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Log Study Time</h2>
        <div className="flex gap-2">
          <input
            type="number"
            value={studyTime}
            onChange={(e) => setStudyTime(e.target.value)}
            placeholder="Hours (e.g., 2.5)"
            step="0.5"
            className="flex-1 bg-primary-dark text-white px-4 py-3 rounded-lg border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
          />
          <button
            onClick={handleSaveTime}
            className="bg-accent-gold text-primary-dark px-6 py-3 rounded-lg font-semibold hover:bg-accent-lightgold transition-all"
          >
            Save
          </button>
        </div>
      </div>

      {/* 7-Day Progress Chart */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">7-Day Progress</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="date" stroke="#FFD700" style={{ fontSize: '12px' }} />
            <YAxis stroke="#FFD700" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1E3A5F', border: '1px solid #FFD700', borderRadius: '8px' }}
              labelStyle={{ color: '#FFD700' }}
            />
            <Line type="monotone" dataKey="hours" stroke="#FFD700" strokeWidth={3} dot={{ fill: '#FFD700', r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pomodoro Timer */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Focus Timer (Pomodoro)</h2>
        <div className="text-center mb-6">
          <div className="text-6xl font-bold text-accent-gold mb-4">
            {String(timerMinutes).padStart(2, '0')}:{String(timerSeconds).padStart(2, '0')}
          </div>
          <div className="flex justify-center gap-4">
            <button
              onClick={toggleTimer}
              className="bg-accent-gold text-primary-dark p-4 rounded-full hover:bg-accent-lightgold transition-all"
            >
              {isTimerRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>
            <button
              onClick={resetTimer}
              className="bg-white/20 text-white p-4 rounded-full hover:bg-white/30 transition-all"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* YouTube Lectures */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">YouTube Lectures</h2>

        {/* Add Lecture Form */}
        <div className="mb-4 space-y-2">
          <input
            type="text"
            value={newLectureTitle}
            onChange={(e) => setNewLectureTitle(e.target.value)}
            placeholder="Lecture Title"
            className="w-full bg-primary-dark text-white px-4 py-3 rounded-lg border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
          />
          <div className="flex gap-2">
            <input
              type="url"
              value={newLectureUrl}
              onChange={(e) => setNewLectureUrl(e.target.value)}
              placeholder="YouTube URL"
              className="flex-1 bg-primary-dark text-white px-4 py-3 rounded-lg border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
            />
            <button
              onClick={handleAddLecture}
              className="bg-accent-gold text-primary-dark p-3 rounded-lg hover:bg-accent-lightgold transition-all"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Lectures List */}
        <div className="space-y-2">
          {lectures.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No lectures added yet</p>
          ) : (
            lectures.map((lecture) => (
              <div key={lecture.id} className="bg-primary-dark/50 rounded-lg p-3 flex items-center justify-between">
                <div className="flex-1">
                  <a
                    href={lecture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-gold hover:text-accent-lightgold font-medium"
                  >
                    {lecture.title}
                  </a>
                </div>
                <button
                  onClick={() => handleDeleteLecture(lecture.id)}
                  className="text-red-400 hover:text-red-300 ml-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
