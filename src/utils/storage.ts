import AsyncStorage from '@react-native-async-storage/async-storage';

const LOGS_KEY = '@OutsmartDaily_logs';
const STREAK_KEY = '@OutsmartDaily_streak';

export const saveLogs = async (logs: any[]) => {
    await AsyncStorage.setItem(LOGS_KEY, JSON.stringify(logs));
};

export const loadLogs = async () => {
    const data = await AsyncStorage.getItem(LOGS_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveStreak = async (streak: number) => {
    await AsyncStorage.setItem(STREAK_KEY, streak.toString());
};

export const loadStreak = async () => {
    const data = await AsyncStorage.getItem(STREAK_KEY);
    return data ? parseInt(data, 10) : 0;
}