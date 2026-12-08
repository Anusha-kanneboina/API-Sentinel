
import api from './api';

const login = async (credentials) => {
  const response = await api.post('token/', credentials);
  return response.data;
};

const register = async (userData) => {
  const response = await api.post('register/', userData);
  return response.data;
};

const authService = {
  login,
  register,
};

export default authService;
