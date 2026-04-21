export interface LogEntry {
  id: string;
  routineId: number;
  date: string;
  completed: boolean;
  notes: string | undefined;
}

export interface AppState {
    logs: LogEntry[];
    streak: number;
}