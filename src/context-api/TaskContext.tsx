import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  initialTaskState,
  taskReducer,
  type TaskAction,
  type TaskState,
} from "./taskReducer";
import { fetchTasks } from "../shared/mockApi";

interface TaskContextValue {
  state: TaskState;
  dispatch: Dispatch<TaskAction>;
}

interface TaskProviderProps {
  children: ReactNode;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: TaskProviderProps) {
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  useEffect(() => {
    let cancelled = false;

    dispatch({ type: "FETCH_START" });
    fetchTasks()
      .then((tasks) => {
        if (cancelled) return;
        dispatch({ type: "FETCH_SUCCESS", payload: tasks });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error ? error.message : "Błąd pobierania danych.";
        dispatch({ type: "FETCH_ERROR", payload: message });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTaskContext(): TaskContextValue {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error(
      "useTaskContext musi być wywoływany wewnątrz TaskProvider.",
    );
  }
  return context;
}
