
import api from './api';

const getCompanies = async (token) => {
  const response = await api.get('companies/', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const createCompany = async (companyData, token) => {
  const response = await api.post('companies/', companyData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const companyService = {
  getCompanies,
  createCompany,
};

export default companyService;
