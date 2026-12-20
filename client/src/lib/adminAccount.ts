// Rules and error codes shared by the register form and its API.

export const minPasswordLength = 10;
export const maxPasswordLength = 128;

export type RegisterErrorCode =
  | "invalidEmail"
  | "passwordLength"
  | "passwordMismatch"
  | "emailTaken"
  | "registerFailed";

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export const isValidEmail = (email: string) =>
  email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidPassword = (password: string) =>
  password.length >= minPasswordLength && password.length <= maxPasswordLength;
