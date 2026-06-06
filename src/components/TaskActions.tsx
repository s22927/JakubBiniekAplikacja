import { observer } from "mobx-react-lite";
import { taskStore } from "../mobx";
import type { Task, TaskStatus } from "../types/task";

interface TaskActionsProps {
  task: Task;
}

const STATUS_TRANSITIONS: Record<
  TaskStatus,
  { nextStatus: TaskStatus; label: string } | null
> = {
  todo: { nextStatus: "in_progress", label: "Rozpocznij" },
  in_progress: { nextStatus: "done", label: "Zakończ" },
  done: null,
};

export const TaskActions = observer(({ task }: TaskActionsProps) => {
  const handleStatusChange = () => {
    const transition = STATUS_TRANSITIONS[task.status];
    if (!transition) return;
    taskStore.changeStatus(task.id, transition.nextStatus);
  };

  const handleDelete = () => {
    taskStore.deleteTask(task.id);
  };

  const transition = STATUS_TRANSITIONS[task.status];

  return (
    <div className="task-actions">
      {transition && (
        <button
          className="button-action button-status"
          onClick={handleStatusChange}
        >
          {transition.label}
        </button>
      )}
      <button className="button-action button-delete" onClick={handleDelete}>
        Usuń
      </button>
    </div>
  );
});
