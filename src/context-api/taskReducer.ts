import type { Task, TaskFiltersState, TaskStatus } from "../types/task";

export interface TaskState {
  tasks: Task[];
  filters: TaskFiltersState;
  isLoading: boolean;
  error: string | null;
}

export type TaskAction =
  | { type: "ADD_TASK"; payload: Task }
  | {
      type: "UPDATE_TASK";
      payload: { id: string; changes: Partial<Omit<Task, "id" | "createdAt">> };
    }
  | { type: "CHANGE_STATUS"; payload: { id: string; status: TaskStatus } }
  | { type: "DELETE_TASK"; payload: { id: string } }
  | { type: "SET_FILTER"; payload: Partial<TaskFiltersState> }
  | { type: "RESET_FILTERS" }
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Task[] }
  | { type: "FETCH_ERROR"; payload: string };

export const initialFilters: TaskFiltersState = {
  status: "all",
  priority: "all",
  assigned: "all",
  search: "",
};

export const initialTaskState: TaskState = {
  tasks: [],
  filters: initialFilters,
  isLoading: false,
  error: null,
};

export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.changes }
            : task,
        ),
      };

    case "CHANGE_STATUS":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task,
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      };

    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case "RESET_FILTERS":
      return { ...state, filters: initialFilters };

    case "FETCH_START":
      return { ...state, isLoading: true, error: null };

    case "FETCH_SUCCESS":
      return { ...state, isLoading: false, error: null, tasks: action.payload };

    case "FETCH_ERROR":
      return { ...state, isLoading: false, error: action.payload };

    default:
      return state;
  }
}
