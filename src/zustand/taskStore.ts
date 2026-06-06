import { create } from "zustand";
import { fetchTasks } from "../shared/mockApi";
import type { Task, TaskFiltersState, TaskStatus } from "../types/task";

interface TaskStore {
  tasks: Task[];
  filters: TaskFiltersState;
  isLoading: boolean;
  error: string | null;
  addTask: (task: Task) => void;
  updateTask: (
    id: string,
    changes: Partial<Omit<Task, "id" | "createdAt">>,
  ) => void;
  changeStatus: (id: string, status: TaskStatus) => void;
  deleteTask: (id: string) => void;
  setFilter: (partial: Partial<TaskFiltersState>) => void;
  resetFilters: () => void;
  loadTasks: () => Promise<void>;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  filters: { status: "all", priority: "all", assigned: "all", search: "" },
  isLoading: false,
  error: null,
  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  updateTask: (id, changes) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...changes } : t)),
    })),
  changeStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
    })),
  deleteTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
  setFilter: (partial) =>
    set((state) => ({ filters: { ...state.filters, ...partial } })),
  resetFilters: () =>
    set({
      filters: { status: "all", priority: "all", assigned: "all", search: "" },
    }),
  loadTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await fetchTasks();
      set({ tasks: data, isLoading: false });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Nieznany błąd.",
        isLoading: false,
      });
    }
  },
}));
