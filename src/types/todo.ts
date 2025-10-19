export interface TodoCreate {
  title: string;
  description: string;
  priority: number;
  created_at: string;
}

export interface TodoUpdate {
  title?: string;
  description?: string;
  priority?: number;
  completed?: boolean;
}

export interface TodoResponse {
  id: number;
  title: string;
  description: string;
  priority: number;
  created_at: string;
  completed: boolean;
  owner_id: number;
}

export interface UserCreate {
  email: string;
  password: string;
}

export interface UserResponse {
  id: number;
  email: string;
}

export interface LoginRequest {
  username: string; // email
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface TaskForSuggestions {
  title: string;
}

export interface ApiError {
  detail: string;
}
