
import React, { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "@/components/ui/use-toast";

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: (email: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signInWithGoogle: async () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('stocksim_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user session", e);
        localStorage.removeItem('stocksim_user');
      }
    }
    setLoading(false);
  }, []);

  const signInWithGoogle = async (email: string) => {
    // Simulate API call
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    const newUser = {
      email: email,
      name: email.split('@')[0]
    };

    localStorage.setItem('stocksim_user', JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);

    toast({
      title: "Welcome back!",
      description: `Signed in as ${newUser.email}`,
    });
  };

  const logout = () => {
    localStorage.removeItem('stocksim_user');
    setUser(null);
    toast({
      title: "Signed out",
      description: "You have been logged out successfully.",
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

