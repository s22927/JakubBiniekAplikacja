import type { Task } from "../types/task";

interface TaskStoreState {
  tasks: Task[];
  filters: {
    status: string;
    priority: string;
    assigned: string;
    search: string;
  };
}

export const selectFilteredTasks = (state: TaskStoreState): Task[] =>
  state.tasks
    .filter(
      (t) =>
        state.filters.status === "all" || t.status === state.filters.status,
    )
    .filter(
      (t) =>
        state.filters.priority === "all" ||
        t.priority === state.filters.priority,
    )
    .filter(
      (t) =>
        state.filters.assigned === "all" ||
        t.assigned === state.filters.assigned,
    )
    .filter(
      (t) =>
        state.filters.search === "" ||
        t.title.toLowerCase().includes(state.filters.search.toLowerCase()) ||
        t.description
          .toLowerCase()
          .includes(state.filters.search.toLowerCase()),
    );

export const selectTaskCounts = (state: TaskStoreState) => ({
  todo: state.tasks.filter((t) => t.status === "todo").length,
  inProgress: state.tasks.filter((t) => t.status === "in_progress").length,
  done: state.tasks.filter((t) => t.status === "done").length,
  total: state.tasks.length,
});

export const selectAssignees = (state: TaskStoreState): string[] => {
  const unique = new Set(state.tasks.map((t) => t.assigned));
  return Array.from(unique).sort();
};
