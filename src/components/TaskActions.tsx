import { useTaskStore } from "../zustand";
import type { Task, TaskStatus } from "../types/task";
import React from "react";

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
  const changeStatus = useTaskStore((s) => s.changeStatus);
  const deleteTask = useTaskStore((s) => s.deleteTask);

  const handleStatusChange = () => {
    const transition = STATUS_TRANSITIONS[task.status];
    if (!transition) return;
    changeStatus(task.id, transition.nextStatus);
  };

  const handleDelete = () => {
    deleteTask(task.id);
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
