import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import {
  loginUser,
  registerUser,
  getCurrentUser,
} from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check whether a user is already authenticated.
  useEffect(() => {
    const initializeAuth = async () => {
      const accessToken = localStorage.getItem('access');
      const refreshToken = localStorage.getItem('refresh');

      if (!accessToken && !refreshToken) {
        setLoading(false);
        return;
      }

      try {
        const userData = await getCurrentUser();
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login.
  const login = async (credentials) => {
    const response = await loginUser(credentials);

    localStorage.setItem('access', response.access);
    localStorage.setItem('refresh', response.refresh);

    setUser(response.user);

    return response.user;
  };

  // Register.
  const register = async (userData) => {
    return await registerUser(userData);
  };

  // Logout.
  const logout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');

    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access authentication context.
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within an AuthProvider'
    );
  }

  return context;
};