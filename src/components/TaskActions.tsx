import { useTaskContext } from "../context-api";
import type { Task, TaskStatus } from "../types/task";

interface TaskActionsProps {
  task: Task;
}

const STATUS_CHANGES: Record<
  TaskStatus,
  { nextStatus: TaskStatus; label: string } | null
> = {
  todo: { nextStatus: "in_progress", label: "Rozpocznij" },
  in_progress: { nextStatus: "done", label: "Zakończ" },
  done: null,
};

export function TaskActions({ task }: TaskActionsProps) {
  const { dispatch } = useTaskContext();

  const handleStatusChange = () => {
    const transition = STATUS_CHANGES[task.status];
    if (!transition) return;

    dispatch({
      type: "CHANGE_STATUS",
      payload: { id: task.id, status: transition.nextStatus },
    });
  };

  const handleDelete = () => {
    dispatch({
      type: "DELETE_TASK",
      payload: { id: task.id },
    });
  };

  const change = STATUS_CHANGES[task.status];

  return (
    <div className="task-actions">
      {change && (
        <button
          className="button-action button-status"
          onClick={handleStatusChange}
        >
          {change.label}
        </button>
      )}
      <button className="button-action button-delete" onClick={handleDelete}>
        Usuń
      </button>
    </div>
  );
}
