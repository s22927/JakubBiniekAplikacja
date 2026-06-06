import { createSelector } from "@reduxjs/toolkit";
import type { TaskStatus } from "../types/task";
import type { RootState } from "./store";

const selectTasks = (state: RootState) => state.tasks.tasks;
const selectFilters = (state: RootState) => state.filters;
const selectUi = (state: RootState) => state.ui;

export const selectIsLoading = (state: RootState) => selectUi(state).isLoading;
export const selectError = (state: RootState) => selectUi(state).error;

export const selectFilteredTasks = createSelector(
  [selectTasks, selectFilters],
  (tasks, filters) => {
    const query = filters.search.trim().toLowerCase();

    return tasks.filter((task) => {
      if (filters.status !== "all" && task.status !== filters.status) {
        return false;
      }
      if (filters.priority !== "all" && task.priority !== filters.priority) {
        return false;
      }
      if (filters.assigned !== "all" && task.assigned !== filters.assigned) {
        return false;
      }
      if (query.length > 0) {
        const matchesTitle = task.title.toLowerCase().includes(query);
        const matchesDescription = task.description
          .toLowerCase()
          .includes(query);
        if (!matchesTitle && !matchesDescription) return false;
      }
      return true;
    });
  },
);

export const selectTaskCounts = createSelector([selectTasks], (tasks) => {
  return tasks.reduce(
    (acc, task) => {
      acc[task.status] += 1;
      acc.total += 1;
      return acc;
    },
    { todo: 0, in_progress: 0, done: 0, total: 0 } as Record<
      TaskStatus | "total",
      number
    >,
  );
});

export const selectAssignees = createSelector([selectTasks], (tasks) => {
  const unique = new Set(tasks.map((task) => task.assigned));
  return Array.from(unique).sort();
});
