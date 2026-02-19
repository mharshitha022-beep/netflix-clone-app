import { createContext, useContext, useState, useEffect } from 'react';
import { getAuthState, login as authLogin, signup as authSignup, logout as authLogout } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    user: null,
    token: null,
    isLoading: true,
  });

  // Initialize auth state from localStorage
  useEffect(() => {
    const state = getAuthState();
    setAuthState({
      ...state,
      isLoading: false,
    });
  }, []);

  const login = (credentials) => {
    const result = authLogin(credentials);
    if (result.success) {
      setAuthState({
        isAuthenticated: true,
        user: result.user,
        token: result.token,
        isLoading: false,
      });
    }
    return result;
  };

  const signup = (userData) => {
    const result = authSignup(userData);
    if (result.success) {
      setAuthState({
        isAuthenticated: true,
        user: result.user,
        token: result.token,
        isLoading: false,
      });
    }
    return result;
  };

  const logout = () => {
    authLogout();
    setAuthState({
      isAuthenticated: false,
      user: null,
      token: null,
      isLoading: false,
    });
  };

  const value = {
    ...authState,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
