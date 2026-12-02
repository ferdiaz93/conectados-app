import type { AuthTokens, User } from "@/models/user";

export type {
  AuthResponse,
  AuthTokens,
  ForgotPasswordCredentials,
  LoginCredentials,
  RegisterCredentials,
  User
} from "@/models/user";

export type AuthContextValue = {
  user: User | null;
  hasSession: boolean;
  isAuthenticated: boolean;
  loading: boolean;
  signIn: (tokens: AuthTokens, user: User) => Promise<void>;
  /** Clears tokens/session without touching the locale. */
  endSession: () => Promise<void>;
  logout: () => void | Promise<void>;
  /** Logout plus locale — used after deleting the account. */
  clearSessionIdentity: () => Promise<void>;
  updateUser: (user: User) => Promise<void>;
};
