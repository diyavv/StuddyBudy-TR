// User
export interface User {
  id: string;
  email: string;
  full_name: string;
  study_goal?: string;
  study_field?: string;
}

// Auth
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  full_name: string;
  study_goal?: string;
  study_field?: string;
}

// Room
export type RoomCategory = 'YKS' | 'Universite' | 'Yazilim' | 'Ingilizce' | 'ALES' | 'KPSS';

export interface Room {
  id: string;
  name: string;
  category: RoomCategory;
  description: string;
  max_users: number;
  active_users_count: number;
  is_active: boolean;
}

// API Response
export interface ApiResponse<T> {
  data: T;
  status: number;
}