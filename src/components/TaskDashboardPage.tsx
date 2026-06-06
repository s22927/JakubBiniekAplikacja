import { useEffect } from "react";
import { useTaskStore } from "../zustand";
import { TaskStats } from "./TaskStats";
import { TaskFilters } from "./TaskFilters";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

export function TaskDashboardPage() {
  const isLoading = useTaskStore((s) => s.isLoading);
  const error = useTaskStore((s) => s.error);
  const loadTasks = useTaskStore((s) => s.loadTasks);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (isLoading) {
    return <div className="loading">Ładowanie zadań...</div>;
  }

  if (error) {
    return <div className="error">Błąd: {error}</div>;
  }

  return (
    <div className="panel">
      <TaskStats />
      <TaskForm />
      <TaskFilters />
      <TaskList />
    </div>
  );
}
