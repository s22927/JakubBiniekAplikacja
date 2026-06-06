import React from "react";
import { useAppDispatch } from "../redux/hooks";
import { changeStatus, deleteTask } from "../redux/slices/tasksSlice";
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

export const TaskActions = React.memo(({ task }: TaskActionsProps) => {
  const dispatch = useAppDispatch();

  const handleStatusChange = () => {
    const transition = STATUS_TRANSITIONS[task.status];
    if (!transition) return;

    dispatch(changeStatus({ id: task.id, status: transition.nextStatus }));
  };

  const handleDelete = () => {
    dispatch(deleteTask({ id: task.id }));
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
