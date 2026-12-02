import { useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { getProfile, profileToUser } from "@/api/profile/profile-api";
import { useLanguage } from "@/i18n/language-context";

import {
  clearTokens,
  getTokens,
  getUser,
  saveTokens,
  saveUser,
} from "./storage";
import type { AuthContextValue, AuthTokens, User } from "./types";
import { setUnauthorizedHandler } from "./unauthorized-handler";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [user, setUser] = useState<User | null>(null);
  const [hasSession, setHasSession] = useState(false);
  const [loading, setLoading] = useState(true);
  const queryClient = useQueryClient();
  const { clearLocale } = useLanguage();

  const isAuthenticated = user !== null;

  const endSession = useCallback(async () => {
    setUser(null);
    setHasSession(false);
    await clearTokens();
    queryClient.clear();
  }, [queryClient]);

  const signIn = useCallback(
    async (tokens: AuthTokens, authenticatedUser: User) => {
      await saveTokens(tokens);
      await saveUser(authenticatedUser);
      setUser(authenticatedUser);
      setHasSession(true);
      queryClient.invalidateQueries();
    },
    [queryClient],
  );

  const logout = useCallback(async () => {
    await endSession();
  }, [endSession]);

  const clearSessionIdentity = useCallback(async () => {
    await clearLocale();
    await endSession();
  }, [clearLocale, endSession]);

  const updateUser = useCallback(async (nextUser: User) => {
    await saveUser(nextUser);
    setUser(nextUser);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      void logout();
    });

    return () => {
      setUnauthorizedHandler(null);
    };
  }, [logout]);

  useEffect(() => {
    async function bootstrap() {
      try {
        const tokens = await getTokens();
        if (!tokens) {
          return;
        }

        setHasSession(true);

        try {
          const profileUser = profileToUser(await getProfile());
          await saveUser(profileUser);
          setUser(profileUser);
          return;
        } catch {
          const storedUser = await getUser();
          if (storedUser) {
            setUser(storedUser);
          }
        }
      } catch {
        await clearTokens();
        setHasSession(false);
      } finally {
        setLoading(false);
      }
    }

    bootstrap();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      hasSession,
      isAuthenticated,
      loading,
      signIn,
      endSession,
      logout,
      clearSessionIdentity,
      updateUser,
    }),
    [
      user,
      hasSession,
      isAuthenticated,
      loading,
      signIn,
      endSession,
      logout,
      clearSessionIdentity,
      updateUser,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
