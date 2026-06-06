import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { taskStore } from "../mobx";
import { TaskStats } from "./TaskStats";
import { TaskFilters } from "./TaskFilters";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

export const TaskDashboardPage = observer(() => {
  useEffect(() => {
    taskStore.loadTasks();
  }, []);

  if (taskStore.isLoading) {
    return <div className="loading">Ładowanie zadań...</div>;
  }

  if (taskStore.error) {
    return <div className="error">Błąd: {taskStore.error}</div>;
  }

  return (
    <div className="panel">
      <TaskStats />
      <TaskForm />
      <TaskFilters />
      <TaskList />
    </div>
  );
});
