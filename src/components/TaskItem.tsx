import { observer } from "mobx-react-lite";
import type { Task } from "../types/task";
import { STATUS_LABELS, PRIORITY_LABELS } from "../types/task";
import { TaskActions } from "./TaskActions";

interface TaskItemProps {
  task: Task;
}

export const TaskItem = observer(({ task }: TaskItemProps) => {
  const createdDate = new Date(task.createdAt).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className={`task-item task-item-${task.status}`}>
      <div className="task-item-header">
        <h4 className="task-item-title">{task.title}</h4>
        <span className={`task-item-priority priority-${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
      </div>

      {task.description && (
        <p className="task-item-description">{task.description}</p>
      )}

      <div className="task-item-meta">
        <span className={`task-item-status status-${task.status}`}>
          {STATUS_LABELS[task.status]}
        </span>
        <span className="task-item-assigned">{task.assigned}</span>
        <span className="task-item-date">{createdDate}</span>
      </div>

      <TaskActions task={task} />
    </div>
  );
});
