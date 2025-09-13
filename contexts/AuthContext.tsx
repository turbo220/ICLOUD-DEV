import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (username: string, pass: string) => boolean;
  logout: () => void;
  register: (username: string, email: string, pass: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database
const mockUsers: { [key: string]: User & { pass: string } } = {
  'admin': { id: '1', username: 'admin', email: 'admin@example.com', pass: 'password123', role: 'admin' }
};


export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = sessionStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  
  // Expose users list without passwords
  const users: User[] = Object.values(mockUsers).map(({ pass, ...user }) => user);

  const login = (username: string, pass: string): boolean => {
    const foundUser = Object.values(mockUsers).find(u => u.username.toLowerCase() === username.toLowerCase());
    if (foundUser && foundUser.pass === pass) {
      const { pass: _, ...userToStore } = foundUser;
      sessionStorage.setItem('user', JSON.stringify(userToStore));
      setUser(userToStore);
      return true;
    }
    return false;
  };

  const logout = () => {
    sessionStorage.removeItem('user');
    setUser(null);
  };

  const register = (username: string, email: string, pass: string): boolean => {
     if (Object.values(mockUsers).some(u => u.username.toLowerCase() === username.toLowerCase())) {
         alert("Username already exists!");
         return false;
     }
     const newUser: User = { 
        id: Date.now().toString(), 
        username, 
        email, 
        role: 'member' 
    };
     mockUsers[username] = { ...newUser, pass };
     sessionStorage.setItem('user', JSON.stringify(newUser));
     setUser(newUser);
     // This will trigger a re-render with the new user in the list
     return true;
  }

  return (
    <AuthContext.Provider value={{ user, users, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};