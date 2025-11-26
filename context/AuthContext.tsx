import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  signup: (name: string, email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('nokhba_current_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // 1. ADMIN CHECK (Hardcoded for security simulation)
    if (email === 'admin@nokhba.com' && pass === '123456') {
      const adminUser: User = { 
        name: 'المدير العام', 
        email: 'admin@nokhba.com',
        isAdmin: true 
      };
      setUser(adminUser);
      localStorage.setItem('nokhba_current_user', JSON.stringify(adminUser));
      return { success: true };
    }

    // 2. REGULAR USER CHECK
    const usersStr = localStorage.getItem('nokhba_users_db');
    const users = usersStr ? JSON.parse(usersStr) : [];
    
    const foundUser = users.find((u: any) => u.email === email && u.password === pass);

    if (foundUser) {
      const userObj: User = { name: foundUser.name, email: foundUser.email, isAdmin: false };
      setUser(userObj);
      localStorage.setItem('nokhba_current_user', JSON.stringify(userObj));
      return { success: true };
    }

    return { success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
  };

  const signup = async (name: string, email: string, pass: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === 'admin@nokhba.com') {
        return { success: false, message: 'لا يمكن تسجيل هذا البريد الإلكتروني' };
    }

    const usersStr = localStorage.getItem('nokhba_users_db');
    const users = usersStr ? JSON.parse(usersStr) : [];

    if (users.find((u: any) => u.email === email)) {
      return { success: false, message: 'البريد الإلكتروني مستخدم بالفعل' };
    }

    const newUser = { name, email, password: pass };
    users.push(newUser);
    localStorage.setItem('nokhba_users_db', JSON.stringify(users));

    // Auto login after signup
    const userObj: User = { name, email, isAdmin: false };
    setUser(userObj);
    localStorage.setItem('nokhba_current_user', JSON.stringify(userObj));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nokhba_current_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};