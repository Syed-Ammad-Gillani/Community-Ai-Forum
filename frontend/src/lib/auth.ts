// Register API integration
export async function registerUser(username: string, email: string, password: string) {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      username,
      email,
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error: any) {
    throw error.response ? error.response.data : error;
  }
}
import { AuthUser } from '@/types';


import axios from 'axios';
const AUTH_KEY = 'community-ai-forum-auth';
// Login API integration
export async function loginUser(email: string, password: string) {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email,
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error: any) {
    throw error.response ? error.response.data : error;
  }
}

export const authService = {
  getToken: (): string | null => {
    const auth = localStorage.getItem(AUTH_KEY);
    return auth ? JSON.parse(auth).token : null;
  },

  getUser: (): AuthUser | null => {
    const auth = localStorage.getItem(AUTH_KEY);
    return auth ? JSON.parse(auth) : null;
  },

  setAuth: (user: AuthUser): void => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  },

  clearAuth: (): void => {
    localStorage.removeItem(AUTH_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!authService.getToken();
  }
};