'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Trash2, Check } from 'lucide-react';
import { getHabits, saveHabits, getHabitsData, saveHabitsData } from '../utils/storage';

interface HabitsTrackerProps {
  onBack: () => void;
}

interface Habit {
  id: number;
  name: string;
}

interface HabitProgress {
  id: number;
  habitId: number;
  date: string;
  completed: boolean;
}

export default function HabitsTracker({ onBack }: HabitsTrackerProps) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [todayProgress, setTodayProgress] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    loadHabits();
    loadTodayProgress();
  }, []);

  const loadHabits = () => {
    const habitsData = getHabits();
    setHabits(habitsData);
  };

  const loadTodayProgress = () => {
    const today = new Date().toDateString();
    const progressData = getHabitsData();
    const todayData = progressData.filter(p => p.date === today);

    const progress: { [key: number]: boolean } = {};
    todayData.forEach(p => {
      progress[p.habitId] = p.completed;
    });

    setTodayProgress(progress);
  };

  const handleAddHabit = () => {
    if (!newHabitName.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: newHabitName.trim()
    };

    const updated = [...habits, newHabit];
    saveHabits(updated);
    setHabits(updated);
    setNewHabitName('');
  };

  const handleDeleteHabit = (id: number) => {
    const updated = habits.filter(h => h.id !== id);
    saveHabits(updated);
    setHabits(updated);

    // Also remove progress data for this habit
    const progressData = getHabitsData();
    const updatedProgress = progressData.filter(p => p.habitId !== id);
    saveHabitsData(updatedProgress);

    // Update today's progress state
    const newTodayProgress = { ...todayProgress };
    delete newTodayProgress[id];
    setTodayProgress(newTodayProgress);
  };

  const handleToggleHabit = (habitId: number) => {
    const today = new Date().toDateString();
    const progressData = getHabitsData();

    const existingIndex = progressData.findIndex(
      p => p.date === today && p.habitId === habitId
    );

    if (existingIndex >= 0) {
      progressData[existingIndex].completed = !progressData[existingIndex].completed;
    } else {
      progressData.push({
        id: Date.now(),
        habitId,
        date: today,
        completed: true
      });
    }

    saveHabitsData(progressData);

    const newCompleted = existingIndex >= 0
      ? progressData[existingIndex].completed
      : true;

    setTodayProgress({
      ...todayProgress,
      [habitId]: newCompleted
    });
  };

  const getCompletionRate = () => {
    if (habits.length === 0) return 0;
    const completed = Object.values(todayProgress).filter(Boolean).length;
    return (completed / habits.length) * 100;
  };

  const getLast7DaysCompletion = () => {
    const progressData = getHabitsData();
    const last7Days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toDateString();

      const dayData = progressData.filter(p => p.date === dateStr && p.completed);
      const totalHabits = habits.length || 1;
      const percentage = (dayData.length / totalHabits) * 100;

      last7Days.push({
        date: date.toLocaleDateString('en', { weekday: 'short' }),
        percentage: Math.round(percentage)
      });
    }

    return last7Days;
  };

  return (
    <div className="min-h-screen p-6 pb-24">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="text-accent-gold mr-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-accent-gold">Habits Tracker</h1>
      </div>

      {/* Today's Completion Rate */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Today's Progress</h2>
        <div className="relative w-full h-8 bg-primary-dark rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent-gold to-accent-lightgold transition-all duration-500"
            style={{ width: `${getCompletionRate()}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">
            {Math.round(getCompletionRate())}% Complete
          </div>
        </div>
      </div>

      {/* 7-Day Streak */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">7-Day Streak</h2>
        <div className="flex justify-between gap-2">
          {getLast7DaysCompletion().map((day, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <div
                className={`w-full h-20 rounded-lg mb-2 flex items-end justify-center pb-2 text-xs font-bold ${
                  day.percentage >= 100
                    ? 'bg-green-500'
                    : day.percentage >= 50
                    ? 'bg-yellow-500'
                    : 'bg-gray-600'
                }`}
                style={{ height: `${Math.max(day.percentage, 20)}px` }}
              >
                {day.percentage}%
              </div>
              <span className="text-xs text-gray-400">{day.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Habit */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Add New Habit</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddHabit()}
            placeholder="Habit name (e.g., Read 30 mins)"
            className="flex-1 bg-primary-dark text-white px-4 py-3 rounded-lg border border-accent-gold/30 focus:outline-none focus:border-accent-gold"
          />
          <button
            onClick={handleAddHabit}
            className="bg-accent-gold text-primary-dark p-3 rounded-lg hover:bg-accent-lightgold transition-all"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Habits List */}
      <div className="bg-primary-blue/50 backdrop-blur-sm rounded-2xl p-6 border border-accent-gold/30">
        <h2 className="text-lg font-semibold text-white mb-4">Today's Habits</h2>
        {habits.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No habits yet. Add one above!</p>
        ) : (
          <div className="space-y-2">
            {habits.map((habit) => (
              <div
                key={habit.id}
                className={`rounded-lg p-4 flex items-center justify-between transition-all ${
                  todayProgress[habit.id]
                    ? 'bg-green-900/30 border border-green-500/50'
                    : 'bg-primary-dark/50 border border-accent-gold/20'
                }`}
              >
                <div className="flex items-center flex-1">
                  <button
                    onClick={() => handleToggleHabit(habit.id)}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center mr-4 transition-all ${
                      todayProgress[habit.id]
                        ? 'bg-green-500 border-green-500'
                        : 'border-accent-gold/50'
                    }`}
                  >
                    {todayProgress[habit.id] && <Check className="w-5 h-5 text-white" />}
                  </button>
                  <span
                    className={`font-medium ${
                      todayProgress[habit.id] ? 'text-green-300 line-through' : 'text-white'
                    }`}
                  >
                    {habit.name}
                  </span>
                </div>
                <button
                  onClick={() => handleDeleteHabit(habit.id)}
                  className="text-red-400 hover:text-red-300 ml-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
