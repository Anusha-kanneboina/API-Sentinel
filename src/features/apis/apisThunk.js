
import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// FETCH ALL MONITORED APIs
export const fetchMonitoredApis = createAsyncThunk(
  'apis/fetchMonitoredApis',
  async (token, { rejectWithValue }) => {
    try {
      const response = await api.get('monitoring/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Failed to fetch monitored APIs',
        }
      );
    }
  }
);

// CREATE NEW API
export const createMonitoredApi = createAsyncThunk(
  'apis/createMonitoredApi',
  async ({ token, apiData }, { rejectWithValue }) => {
    try {
      const response = await api.post('monitoring/', apiData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Failed to create monitored API',
        }
      );
    }
  }
);

// UPDATE EXISTING API
export const updateMonitoredApi = createAsyncThunk(
  'apis/updateMonitoredApi',
  async ({ token, id, apiData }, { rejectWithValue }) => {
    try {
      const response = await api.patch(
        `monitoring/${id}/`,
        apiData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Failed to update API',
        }
      );
    }
  }
);

// DELETE API
export const deleteMonitoredApi = createAsyncThunk(
  'apis/deleteMonitoredApi',
  async ({ token, id }, { rejectWithValue }) => {
    try {
      await api.delete(`monitoring/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return id;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Failed to delete API',
        }
      );
    }
  }
);

// MANUALLY CHECK API
export const checkMonitoredApi = createAsyncThunk(
  'apis/checkMonitoredApi',
  async ({ token, id }, { rejectWithValue }) => {
    try {
      const response = await api.post(
        `monitoring/${id}/check/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Failed to check API',
        }
      );
    }
  }
);


// FETCH API CHECK HISTORY
export const fetchApiHistory = createAsyncThunk(
  'apis/fetchApiHistory',
  async ({ token, id, params = {} }, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `monitoring/${id}/history/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params,
        }
      );

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          detail: 'Failed to fetch API check history',
        }
      );
    }
  }
);
