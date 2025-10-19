import axios, { type AxiosInstance, type AxiosResponse } from "axios";
import type {
  TodoCreate,
  TodoUpdate,
  TodoResponse,
  UserCreate,
  UserResponse,
  LoginRequest,
  LoginResponse,
} from "../types/todo";

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("token");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/";
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const formData = new FormData();
    formData.append("username", credentials.username);
    formData.append("password", credentials.password);

    const response: AxiosResponse<LoginResponse> = await this.api.post(
      "/users/login",
      formData,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  }

  async signup(userData: UserCreate): Promise<UserResponse> {
    const response: AxiosResponse<UserResponse> = await this.api.post(
      "/users/signup",
      userData
    );
    return response.data;
  }

  // Todo endpoints
  async getTodos(): Promise<TodoResponse[]> {
    const response: AxiosResponse<TodoResponse[]> = await this.api.get(
      "/todos/"
    );
    return response.data;
  }

  async createTodo(todo: TodoCreate): Promise<TodoResponse> {
    const response: AxiosResponse<TodoResponse> = await this.api.post(
      "/todos/",
      todo
    );
    return response.data;
  }

  async updateTodo(id: number, todo: TodoUpdate): Promise<TodoResponse> {
    const response: AxiosResponse<TodoResponse> = await this.api.put(
      `/todos/${id}`,
      todo
    );
    return response.data;
  }

  async deleteTodo(id: number): Promise<void> {
    await this.api.delete(`/todos/${id}`);
  }

  // AI endpoints
  async generateSubtasks(sentence: string): Promise<TodoResponse[]> {
    const response: AxiosResponse<TodoResponse[]> = await this.api.post(
      "/ai/suggest-subtasks",
      {
        title: sentence,
      }
    );
    return response.data;
  }

  async reprioritizeTasks(): Promise<TodoResponse[]> {
    const response: AxiosResponse<TodoResponse[]> = await this.api.get(
      "/ai/re-prioritize-all"
    );
    return response.data;
  }
}

export const apiService = new ApiService();
