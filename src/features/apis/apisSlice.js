
import { createSlice } from '@reduxjs/toolkit';

import {
  fetchMonitoredApis,
  createMonitoredApi,
  updateMonitoredApi,
  deleteMonitoredApi,checkMonitoredApi,fetchApiHistory,
} from './apisThunk';

const initialState = {
  apis: [],
  isLoading: false,
  error: null,

  history: [],
  historyCount: 0,
  historyNext: null,
  historyPrevious: null,
  historyLoading: false,
  historyError: null,
};

const apisSlice = createSlice({
  name: 'apis',
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // FETCH APIs
      .addCase(fetchMonitoredApis.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(fetchMonitoredApis.fulfilled, (state, action) => {
        state.isLoading = false;

        state.apis = Array.isArray(action.payload)
          ? action.payload
          : action.payload.results || [];
      })

      .addCase(fetchMonitoredApis.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload?.detail || 'Failed to load APIs';
      })

      // CREATE API
      .addCase(createMonitoredApi.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(createMonitoredApi.fulfilled, (state, action) => {
        state.isLoading = false;
        state.apis.push(action.payload);
      })

      .addCase(createMonitoredApi.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload?.detail || 'Failed to create API';
      })

      // UPDATE API
      .addCase(updateMonitoredApi.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(updateMonitoredApi.fulfilled, (state, action) => {
        state.isLoading = false;

        state.apis = state.apis.map((item) =>
          item.id === action.payload.id
            ? action.payload
            : item
        );
      })

      .addCase(updateMonitoredApi.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload?.detail || 'Failed to update API';
      })

      // DELETE API
      .addCase(deleteMonitoredApi.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(deleteMonitoredApi.fulfilled, (state, action) => {
        state.isLoading = false;

        state.apis = state.apis.filter(
          (item) => item.id !== action.payload
        );
      })

      .addCase(deleteMonitoredApi.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload?.detail || 'Failed to delete API';
      })
      // MANUAL API CHECK
      .addCase(checkMonitoredApi.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        })

      .addCase(checkMonitoredApi.fulfilled, (state) => {
        state.isLoading = false;
        })

      .addCase(checkMonitoredApi.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
            action.payload?.detail || 'Failed to check API';
        })
              // FETCH API HISTORY
      .addCase(fetchApiHistory.pending, (state) => {
        state.historyLoading = true;
        state.historyError = null;
      })

      .addCase(fetchApiHistory.fulfilled, (state, action) => {
        state.historyLoading = false;
        state.history = action.payload.results;
        state.historyCount = action.payload.count;
        state.historyNext = action.payload.next;
        state.historyPrevious = action.payload.previous;
      })

      .addCase(fetchApiHistory.rejected, (state, action) => {
        state.historyLoading = false;
        state.historyError =
          action.payload?.detail || 'Failed to fetch API history';
      });
    },
});

export default apisSlice.reducer;
