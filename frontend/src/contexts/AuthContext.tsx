import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthUser } from '@/types';
import { authService } from '@/lib/auth';

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = authService.getUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login - in real app, this would make API call
    const mockUser: AuthUser = {
      id: '1',
      username: 'demo_user',
      email,
      avatar: '👤',
      bio: 'Demo user for the Community AI Forum',
      score: 100,
      token: 'mock-jwt-token'
    };
    
    authService.setAuth(mockUser);
    setUser(mockUser);
  };

  const register = async (username: string, email: string, password: string) => {
    // Mock register - in real app, this would make API call
    const mockUser: AuthUser = {
      id: Date.now().toString(),
      username,
      email,
      avatar: '👤',
      bio: '',
      score: 0,
      token: 'mock-jwt-token'
    };
    
    authService.setAuth(mockUser);
    setUser(mockUser);
  };

  const logout = () => {
    authService.clearAuth();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};