
import api from './api';

const login = async (credentials) => {
  const response = await api.post('token/', credentials);

  return response.data;
};

const authService = {
  login,
};

export default authService;
