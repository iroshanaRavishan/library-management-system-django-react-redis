import api from './api';

// Register a new member.
export const registerUser = async (userData) => {
  const response = await api.post('/users/register/', userData);

  return response.data;
};
