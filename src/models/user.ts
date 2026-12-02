export type User = {
  id: string;
  email: string;
  name: string;
};

export type AuthTokens = {
  accessToken: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type ForgotPasswordCredentials = {
  email: string;
};

export type RegisterCredentials = {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
};

export type AuthResponse = {
  tokens: AuthTokens;
  user: User;
};
