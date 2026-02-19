/**
 * Auth service - simulates backend with localStorage
 */

import { AUTH_STORAGE_KEYS } from '../utils/constants';

/**
 * Get all registered users from localStorage
 */
function getUsers() {
  try {
    const users = localStorage.getItem(AUTH_STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  } catch {
    return [];
  }
}

/**
 * Save users to localStorage
 */
function saveUsers(users) {
  localStorage.setItem(AUTH_STORAGE_KEYS.USERS, JSON.stringify(users));
}

/**
 * Sign up new user
 * @param {Object} userData - { email, password }
 * @returns {Object} - { success, message, token?, user? }
 */
export function signup(userData) {
  const users = getUsers();
  const normalizedEmail = userData.email.toLowerCase().trim();

  const exists = users.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (exists) {
    return { success: false, message: 'An account with this email already exists' };
  }

  const user = {
    id: Date.now().toString(),
    email: normalizedEmail,
    password: userData.password, // In production, this would be hashed
  };

  users.push(user);
  saveUsers(users);

  // Auto-login after signup
  const token = `token_${Date.now()}_${user.id}`;
  localStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, token);
  localStorage.setItem(
    AUTH_STORAGE_KEYS.USER,
    JSON.stringify({ id: user.id, email: user.email })
  );

  return {
    success: true,
    token,
    user: { id: user.id, email: user.email },
    message: 'Account created successfully',
  };
}

/**
 * Login user
 * @param {Object} credentials - { email, password }
 * @returns {Object} - { success, message, token?, user? }
 */
export function login(credentials) {
  const users = getUsers();
  const normalizedEmail = credentials.email.toLowerCase().trim();

  const user = users.find(
    (u) =>
      u.email.toLowerCase() === normalizedEmail && u.password === credentials.password
  );

  if (!user) {
    return {
      success: false,
      message: 'Invalid email or password',
    };
  }

  const token = `token_${Date.now()}_${user.id}`;
  localStorage.setItem(AUTH_STORAGE_KEYS.TOKEN, token);
  localStorage.setItem(
    AUTH_STORAGE_KEYS.USER,
    JSON.stringify({ id: user.id, email: user.email })
  );

  return {
    success: true,
    token,
    user: { id: user.id, email: user.email },
    message: 'Login successful',
  };
}

/**
 * Logout - clear auth data from localStorage
 */
export function logout() {
  localStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
  localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
}

/**
 * Get current auth state from localStorage
 */
export function getAuthState() {
  const token = localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
  const userStr = localStorage.getItem(AUTH_STORAGE_KEYS.USER);

  if (!token || !userStr) {
    return { isAuthenticated: false, user: null, token: null };
  }

  try {
    const user = JSON.parse(userStr);
    return { isAuthenticated: true, user, token };
  } catch {
    return { isAuthenticated: false, user: null, token: null };
  }
}
