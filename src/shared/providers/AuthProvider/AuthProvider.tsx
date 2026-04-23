import { useEffect, useState } from "react";
import { AuthContext } from "../../hooks/Auth/AuthContext";
import {
  getSessionUser,
  loginWithCredentials,
  logoutCurrentUser,
} from "../../api/auth";
import type { AuthStatus, AuthUser, LoginCredentials } from "../../types/auth";

type Props = {
  children: React.ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const refreshUser = async (): Promise<AuthUser | null> => {
    try {
      const sessionUser = await getSessionUser();

      if (sessionUser) {
        setUser(sessionUser);
        setStatus("authenticated");
        return sessionUser;
      }

      setUser(null);
      setStatus("unauthenticated");
      return null;
    } catch (error) {
      console.error("Auth fetch error:", error);
      setUser(null);
      setStatus("unauthenticated");
      return null;
    }
  };

  useEffect(() => {
    void refreshUser();
  }, []);

  const login = async ({
    email,
    password,
  }: LoginCredentials): Promise<void> => {
    try {
      await loginWithCredentials({ email, password })
  
      const sessionUser = await refreshUser()
  
      if (!sessionUser) {
        throw new Error('Invalid email or password')
      }
    } catch (error) {
      setUser(null)
      setStatus('unauthenticated')
      throw error
    }
  }

  const logout = async (): Promise<void> => {
    try {
      setStatus("loading");

      await logoutCurrentUser();

      setUser(null);
      setStatus("unauthenticated");
    } catch (error) {
      console.error("Logout failed:", error);
      setUser(null);
      setStatus("unauthenticated");
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        isAuthenticated: status === "authenticated",
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
