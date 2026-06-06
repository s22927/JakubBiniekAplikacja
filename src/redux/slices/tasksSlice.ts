import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Task, TaskStatus } from "../../types/task";
import { fetchTasks } from "../../shared/mockApi";

interface TasksState {
  tasks: Task[];
}

const initialState: TasksState = {
  tasks: [],
};

export const fetchTasksThunk = createAsyncThunk<Task[]>(
  "tasks/fetchTasks",
  async () => {
    return await fetchTasks();
  },
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Task>) {
      state.tasks.unshift(action.payload);
    },
    updateTask(
      state,
      action: PayloadAction<{
        id: string;
        changes: Partial<Omit<Task, "id" | "createdAt">>;
      }>,
    ) {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) {
        Object.assign(task, action.payload.changes);
      }
    },
    changeStatus(
      state,
      action: PayloadAction<{ id: string; status: TaskStatus }>,
    ) {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
      }
    },
    deleteTask(state, action: PayloadAction<{ id: string }>) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload.id);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTasksThunk.fulfilled, (state, action) => {
      state.tasks = action.payload;
    });
  },
});

export const { addTask, updateTask, changeStatus, deleteTask } =
  tasksSlice.actions;
export default tasksSlice.reducer;
