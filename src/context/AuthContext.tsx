import React, { createContext, useState, useContext, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "reader" | "publisher";
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isPublisher: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo users
    if (email === "reader@example.com") {
      setUser({
        id: "1",
        name: "John Reader",
        email: "reader@example.com",
        role: "reader",
        avatar: "https://via.placeholder.com/100x100?text=Reader",
      });
      return true;
    }
    if (email === "publisher@example.com") {
      setUser({
        id: "2",
        name: "Sarah Publisher",
        email: "publisher@example.com",
        role: "publisher",
        avatar: "https://via.placeholder.com/100x100?text=Publisher",
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isPublisher: user?.role === "publisher",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
