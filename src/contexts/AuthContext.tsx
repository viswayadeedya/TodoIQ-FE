import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { apiService } from '../services/api';
import type { UserResponse, LoginRequest, UserCreate } from '../types/todo';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: UserResponse | null;
  token: string | null;
  login: (credentials: LoginRequest) => Promise<void>;
  signup: (userData: UserCreate) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      // You might want to validate the token here or fetch user data
      // For now, we'll just set a basic user object
      setUser({ id: 1, email: 'user@example.com' }); // This should be fetched from API
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginRequest) => {
    try {
      setIsLoading(true);
      const response = await apiService.login(credentials);
      setToken(response.access_token);
      localStorage.setItem('token', response.access_token);
      
      // Set a basic user object - in a real app, you'd fetch this from the API
      setUser({ id: 1, email: credentials.username });
      
      toast.success('Login successful!');
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Login failed';
      toast.error(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: UserCreate) => {
    try {
      setIsLoading(true);
      await apiService.signup(userData);
      toast.success('Account created successfully! Please login.');
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Signup failed';
      toast.error(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    toast.success('Logged out successfully!');
  };

  const value: AuthContextType = {
    user,
    token,
    login,
    signup,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
