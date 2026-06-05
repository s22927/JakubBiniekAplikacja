import { useMemo } from "react";
import { useTaskContext } from "../context-api";
import { TaskStats } from "./TaskStats";
import { TaskFilters } from "./TaskFilters.tsx";
import { TaskList } from "./TaskList.tsx";
import { TaskForm } from "./TaskForm.tsx";

export function TaskDashboardPage() {
  const { state } = useTaskContext();
  const { tasks, isLoading, error } = state;

  const taskCounts = useMemo(
    () => ({
      todo: tasks.filter((t) => t.status === "todo").length,
      inProgress: tasks.filter((t) => t.status === "in_progress").length,
      done: tasks.filter((t) => t.status === "done").length,
      total: tasks.length,
    }),
    [tasks],
  );

  if (isLoading) {
    return <div className="loading">Ładowanie zadań...</div>;
  }

  if (error) {
    return <div className="error">Błąd: {error}</div>;
  }

  return (
    <div className="panel">
      <TaskStats counts={taskCounts} />
      <TaskFilters />
      <TaskForm />
      <TaskList />
    </div>
  );
}
