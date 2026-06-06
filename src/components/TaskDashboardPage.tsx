import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchTasksThunk } from "../redux/slices/tasksSlice";
import { selectIsLoading, selectError } from "../redux/selectors";
import { TaskStats } from "./TaskStats";
import { TaskFilters } from "./TaskFilters";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

export function TaskDashboardPage() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);

  useEffect(() => {
    dispatch(fetchTasksThunk());
  }, [dispatch]);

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
