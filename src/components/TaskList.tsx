import { useMemo } from "react";
import { useTaskContext } from "../context-api";
import { TaskItem } from "./TaskItem";

export function TaskList() {
  const { state } = useTaskContext();

  const visibleTasks = useMemo(() => {
    const query = state.filters.search.trim().toLowerCase();

    return state.tasks.filter((task) => {
      if (
        state.filters.status !== "all" &&
        task.status !== state.filters.status
      ) {
        return false;
      }
      if (
        state.filters.priority !== "all" &&
        task.priority !== state.filters.priority
      ) {
        return false;
      }
      if (
        state.filters.assigned !== "all" &&
        task.assigned !== state.filters.assigned
      ) {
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
  }, [state.tasks, state.filters]);

  if (visibleTasks.length === 0) {
    return <p className="empty-state">Brak zadań spełniających kryteria.</p>;
  }

  return (
    <div className="list">
      {visibleTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
