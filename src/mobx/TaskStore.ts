import { makeAutoObservable, runInAction } from "mobx";
import { fetchTasks } from "../shared/mockApi";
import type { Task, TaskFiltersState, TaskStatus } from "../types/task";

class TaskStore {
  tasks: Task[] = [];
  filters: TaskFiltersState = {
    status: "all",
    priority: "all",
    assigned: "all",
    search: "",
  };
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  addTask(task: Task) {
    this.tasks.unshift(task);
  }

  updateTask(id: string, changes: Partial<Omit<Task, "id" | "createdAt">>) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      Object.assign(task, changes);
    }
  }

  changeStatus(id: string, status: TaskStatus) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.status = status;
    }
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  setFilter(partial: Partial<TaskFiltersState>) {
    Object.assign(this.filters, partial);
  }

  resetFilters() {
    this.filters = {
      status: "all",
      priority: "all",
      assigned: "all",
      search: "",
    };
  }

  async loadTasks() {
    this.isLoading = true;
    this.error = null;
    try {
      const data = await fetchTasks();
      runInAction(() => {
        this.tasks = data;
        this.isLoading = false;
      });
    } catch (e) {
      runInAction(() => {
        this.error = e instanceof Error ? e.message : "Nieznany błąd.";
        this.isLoading = false;
      });
    }
  }

  get filteredTasks(): Task[] {
    return this.tasks
      .filter(
        (t) =>
          this.filters.status === "all" || t.status === this.filters.status,
      )
      .filter(
        (t) =>
          this.filters.priority === "all" ||
          t.priority === this.filters.priority,
      )
      .filter(
        (t) =>
          this.filters.assigned === "all" ||
          t.assigned === this.filters.assigned,
      )
      .filter(
        (t) =>
          this.filters.search === "" ||
          t.title.toLowerCase().includes(this.filters.search.toLowerCase()) ||
          t.description
            .toLowerCase()
            .includes(this.filters.search.toLowerCase()),
      );
  }

  get taskCounts() {
    return {
      todo: this.tasks.filter((t) => t.status === "todo").length,
      inProgress: this.tasks.filter((t) => t.status === "in_progress").length,
      done: this.tasks.filter((t) => t.status === "done").length,
      total: this.tasks.length,
    };
  }

  get assignees(): string[] {
    const unique = new Set(this.tasks.map((t) => t.assigned));
    return Array.from(unique).sort();
  }
}

export const taskStore = new TaskStore();
