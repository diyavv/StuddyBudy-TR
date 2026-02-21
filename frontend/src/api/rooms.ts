import apiClient from './client';
import { Room } from '../types';

export type { Room };

export const roomsApi = {
  getAll: () => apiClient.get<Room[]>('/rooms/'),
  getById: (id: number) => apiClient.get<Room>(`/rooms/${id}/`),
  create: (data: Partial<Room>) => apiClient.post<Room>('/rooms/', data),
  join: (id: number) => apiClient.post(`/rooms/${id}/join/`),
  leave: (id: number) => apiClient.post(`/rooms/${id}/leave/`),
  getMyRooms: () => apiClient.get<Room[]>('/rooms/my_rooms/'),
  getByCategory: (category: string) =>
    apiClient.get<Room[]>(`/rooms/by_category/?category=${category}`),
};