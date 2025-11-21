import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types/service';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'vendor' | 'customer' | 'admin') => Promise<boolean>;
  logout: () => void;
  switchRole: (role: 'vendor' | 'customer') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string, role: 'vendor' | 'customer' | 'admin'): Promise<boolean> => {
    // Mock authentication - in real app, this would call an API
    const mockUsers = [
      { id: '1', name: 'John Vendor', email: 'vendor@example.com', role: 'vendor' as const },
      { id: '2', name: 'Jane Customer', email: 'customer@example.com', role: 'customer' as const },
      { id: '3', name: 'Admin User', email: 'admin@example.com', role: 'admin' as const },
    ];

    const foundUser = mockUsers.find(u => u.email === email && u.role === role);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const switchRole = (role: 'vendor' | 'customer') => {
    if (user) {
      const updatedUser = { ...user, role };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};
