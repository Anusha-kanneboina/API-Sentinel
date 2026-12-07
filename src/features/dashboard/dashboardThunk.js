
import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchDashboardStats',
  async (token, { rejectWithValue }) => {
    try {
      const response = await api.get('monitoring/dashboard/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Failed to fetch dashboard data',
        }
      );
    }
  }
);
