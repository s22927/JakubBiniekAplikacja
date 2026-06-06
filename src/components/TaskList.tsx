import { useShallow } from "zustand/shallow";
import { useTaskStore, selectFilteredTasks } from "../zustand";
import { TaskItem } from "./TaskItem";

export function TaskList() {
  const visibleTasks = useTaskStore(useShallow(selectFilteredTasks));

  if (visibleTasks.length === 0) {
    return (
      <p className="empty-state">
        Brak zadań spełniających kryteria filtrowania.
      </p>
    );
  }

  return (
    <div className="list">
      {visibleTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
