import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TaskFiltersState } from "../../types/task";

const initialState: TaskFiltersState = {
  status: "all",
  priority: "all",
  assigned: "all",
  search: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<Partial<TaskFiltersState>>) {
      Object.assign(state, action.payload);
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setFilter, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
