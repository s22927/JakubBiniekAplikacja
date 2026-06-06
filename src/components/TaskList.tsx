import { useAppSelector } from "../redux/hooks";
import { selectFilteredTasks } from "../redux/selectors";
import type { Task } from "../types/task";
import { TaskItem } from "./TaskItem";

export function TaskList() {
  const visibleTasks = useAppSelector(selectFilteredTasks);

  if (visibleTasks.length === 0) {
    return (
      <p className="empty-state">
        Brak zadań spełniających kryteria filtrowania.
      </p>
    );
  }

  return (
    <div className="list">
      {visibleTasks.map((task: Task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
