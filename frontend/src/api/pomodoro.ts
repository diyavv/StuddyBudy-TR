import apiClient from './client';

export interface PomodoroStats {
    total_sessions: number;
    total_minutes: number;
    streak: number;
}

export const pomodoroApi = {
    saveSession: async (durationMinutes: number, isBreak: boolean = false) => {
        const response = await apiClient.post('/pomodoro/', {
            duration_minutes: durationMinutes,
            is_break: isBreak,
        });
        return response.data;
    },

    getStats: async (): Promise<PomodoroStats> => {
        const response = await apiClient.get('/pomodoro/stats/');
        return response.data;
    },
};
