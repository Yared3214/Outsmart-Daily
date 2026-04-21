import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LogEntry, AppState } from '../types';
import { ROUTINES } from '../data/routines';
import * as Haptics from 'expo-haptics';
import { format, isToday, startOfToday, differenceInCalendarDays } from 'date-fns';

const LOGS_KEY = '@OutsmartDaily_logs';
const STREAK_KEY = '@OutsmartDaily_streak';

interface AppContextType {
  logs: LogEntry[];
  streak: number;
  markRoutineDone: (routineId: number, notes?: string) => Promise<void>;
  getTodaysCompletions: () => LogEntry[];
  getCompletionRate: () => number; // percentage of routines completed today
  getTotalCompletions: () => number;
  getWeeklyData: () => { date: string; count: number }[];
  resetStreakIfNeeded: () => void;
  clearAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [streak, setStreak] = useState<number>(0);

  // Load data on app start
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedLogs = await AsyncStorage.getItem(LOGS_KEY);
        if (savedLogs) setLogs(JSON.parse(savedLogs));

        const savedStreak = await AsyncStorage.getItem(STREAK_KEY);
        if (savedStreak) setStreak(parseInt(savedStreak, 10));
      } catch (e) {
        console.error('Failed to load data', e);
      }
    };
    loadData();
  }, []);

  // Save logs whenever they change
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(LOGS_KEY, JSON.stringify(logs));
      } catch (e) {
        console.error('Failed to save logs', e);
      }
    };
    saveData();
  }, [logs]);

  // Save streak
  useEffect(() => {
    AsyncStorage.setItem(STREAK_KEY, streak.toString());
  }, [streak]);

  // Mark a routine as done
  const markRoutineDone = async (routineId: number, notes?: string) => {
    const today = format(startOfToday(), 'yyyy-MM-dd');
    
    // Check if already completed today
    const existingIndex = logs.findIndex(
      (log) => log.routineId === routineId && log.date === today
    );

    let newLogs = [...logs];

    if (existingIndex >= 0) {
      // Update existing
      newLogs[existingIndex].completed = true;
      if (notes) newLogs[existingIndex].notes = notes;
    } else {
      // Add new log
      newLogs.push({
        id: Date.now().toString(),
        routineId,
        date: today,
        completed: true,
        notes: notes || undefined,
      });
    }

    setLogs(newLogs);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Update streak
    updateStreak(newLogs);
  };

  // Calculate current streak
  const updateStreak = (currentLogs: LogEntry[]) => {
    const sortedLogs = [...currentLogs]
      .filter((log) => log.completed)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    let currentStreak = 0;
    let lastDate = startOfToday();

    for (const log of sortedLogs) {
      const logDate = new Date(log.date);
      const daysDiff = differenceInCalendarDays(lastDate, logDate);

      if (daysDiff === 0 || daysDiff === currentStreak) {
        currentStreak++;
        lastDate = logDate;
      } else {
        break;
      }
    }

    setStreak(currentStreak);
  };

  // Get today's completions
  const getTodaysCompletions = (): LogEntry[] => {
    const today = format(startOfToday(), 'yyyy-MM-dd');
    return logs.filter((log) => log.date === today && log.completed);
  };

  // Completion rate today (out of 18)
  const getCompletionRate = (): number => {
    const todayLogs = getTodaysCompletions();
    const uniqueToday = new Set(todayLogs.map((log) => log.routineId));
    return Math.round((uniqueToday.size / ROUTINES.length) * 100);
  };

  const getTotalCompletions = (): number => {
    return logs.filter((log) => log.completed).length;
  };

  // Weekly data for chart
  const getWeeklyData = () => {
    const data: { date: string; count: number }[] = [];
    const today = startOfToday();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const dayLogs = logs.filter(
        (log) => log.date === dateStr && log.completed
      );
      data.push({
        date: format(date, 'EEE'),
        count: new Set(dayLogs.map((l) => l.routineId)).size,
      });
    }
    return data;
  };

  const resetStreakIfNeeded = () => {
    // Called manually if you want to force recalc
    updateStreak(logs);
  };

  const clearAllData = async () => {
    await AsyncStorage.multiRemove([LOGS_KEY, STREAK_KEY]);
    setLogs([]);
    setStreak(0);
  };

  const value: AppContextType = {
    logs,
    streak,
    markRoutineDone,
    getTodaysCompletions,
    getCompletionRate,
    getTotalCompletions,
    getWeeklyData,
    resetStreakIfNeeded,
    clearAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Custom hook
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};