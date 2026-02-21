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
  id: number;
  name: string;
  category: RoomCategory;
  description: string;
  max_users: number;
  current_participants: number;
  is_active: boolean;
  created_at?: string;
  host?: {
    id: number;
    username: string;
    email: string;
  };
}

// API Response
export interface ApiResponse<T> {
  data: T;
  status: number;
}