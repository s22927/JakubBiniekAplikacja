import { createSlice } from "@reduxjs/toolkit";
import { fetchTasksThunk } from "./tasksSlice";

interface UiState {
  isLoading: boolean;
  error: string | null;
}

const initialState: UiState = {
  isLoading: false,
  error: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasksThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasksThunk.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(fetchTasksThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? "Nieznany błąd.";
      });
  },
});

export default uiSlice.reducer;
