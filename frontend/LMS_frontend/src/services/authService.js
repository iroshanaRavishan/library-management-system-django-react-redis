import api from './api';

// Register a new member.
export const registerUser = async (userData) => {
  const response = await api.post('/users/register/', userData);

  return response.data;
};

// Login using email and password.
export const loginUser = async (credentials) => {
  const response = await api.post('/users/login/', credentials);

  return response.data;
};

// Get the currently authenticated user's profile.
export const getCurrentUser = async () => {
  const response = await api.get('/users/me/');

  return response.data;
};

// Refresh the JWT access token.
export const refreshAccessToken = async (refreshToken) => {
  const response = await api.post('/api/token/refresh/', {
    refresh: refreshToken,
  });

  return response.data;
};