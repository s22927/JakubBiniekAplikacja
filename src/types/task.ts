export type TaskStatus = "todo" | "in_progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assigned: string;
  createdAt: number;
}

export interface TaskFiltersState {
  status: TaskStatus | "all";
  priority: TaskPriority | "all";
  assigned: string | "all";
  search: string;
}

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Niski",
  medium: "Średni",
  high: "Wysoki",
};

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "Do zrobienia",
  in_progress: "W trakcie",
  done: "Zakończone",
};
