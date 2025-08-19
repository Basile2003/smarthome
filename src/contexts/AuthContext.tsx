import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

const login = async (email: string, password: string): Promise<boolean> => {
  try {
    const response = await fetch('http://localhost:3001/api/users');
    const users = await response.json();
    console.log(users); // Pour debug

    const foundUser = users.find(
      (u: any) =>
        u.email.trim().toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (foundUser) {
      setUser({
        id: foundUser.id,
        name: foundUser.username,
        email: foundUser.email,
        role: foundUser.role,
        avatar: foundUser.avatar
      });
      return true;
    }
    return false;
  } catch (error) {
    return false;
  }
};

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};