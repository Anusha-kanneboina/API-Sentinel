
import { createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);

      return response;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Login failed. Please try again.',
        }
      );
    }
  }
);
