// Local Storage utility functions for data persistence

export interface StudyData {
  date: string;
  hours: number;
}

export interface SleepData {
  date: string;
  hours: number;
  sleepTime?: string;
  wakeTime?: string;
}

export interface HabitProgress {
  id: number;
  habitId: number;
  date: string;
  completed: boolean;
}

export interface Habit {
  id: number;
  name: string;
}

export interface YoutubeLecture {
  id: number;
  title: string;
  url: string;
}

// Study Data
export const getStudyData = (): StudyData[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('studyData');
  return data ? JSON.parse(data) : [];
};

export const saveStudyData = (data: StudyData[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('studyData', JSON.stringify(data));
};

// Sleep Data
export const getSleepData = (): SleepData[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('sleepData');
  return data ? JSON.parse(data) : [];
};

export const saveSleepData = (data: SleepData[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('sleepData', JSON.stringify(data));
};

// Habits Data (progress)
export const getHabitsData = (): HabitProgress[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('habitsData');
  return data ? JSON.parse(data) : [];
};

export const saveHabitsData = (data: HabitProgress[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('habitsData', JSON.stringify(data));
};

// Habits (definitions)
export const getHabits = (): Habit[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('habits');
  return data ? JSON.parse(data) : [];
};

export const saveHabits = (data: Habit[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('habits', JSON.stringify(data));
};

// YouTube Lectures
export const getYoutubeLectures = (): YoutubeLecture[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('youtubeLectures');
  return data ? JSON.parse(data) : [];
};

export const saveYoutubeLectures = (data: YoutubeLecture[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('youtubeLectures', JSON.stringify(data));
};
