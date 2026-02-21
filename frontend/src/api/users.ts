import apiClient from './client';

export interface UserProfile {
    id: number;
    username: string;
    email: string;
    full_name: string;
    study_goal: string;
    study_field: string;
}

export const usersApi = {
    getProfile: async (): Promise<UserProfile> => {
        const response = await apiClient.get('/users/me/');
        return response.data;
    },

    updateProfile: async (data: Partial<UserProfile>): Promise<UserProfile> => {
        const response = await apiClient.patch('/users/me/', data);
        return response.data;
    },
};
