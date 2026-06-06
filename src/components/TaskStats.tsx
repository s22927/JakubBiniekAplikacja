import { useShallow } from "zustand/shallow";
import { useTaskStore, selectTaskCounts } from "../zustand";

export function TaskStats() {
  const counts = useTaskStore(useShallow(selectTaskCounts));

  return (
    <div className="statistics">
      <div className="card">
        <span className="value">{counts.total}</span>
        <span className="label">Wszystkie</span>
      </div>
      <div className="card">
        <span className="value">{counts.todo}</span>
        <span className="label">Do zrobienia</span>
      </div>
      <div className="card">
        <span className="value">{counts.inProgress}</span>
        <span className="label">W trakcie</span>
      </div>
      <div className="card">
        <span className="value">{counts.done}</span>
        <span className="label">Zakończone</span>
      </div>
    </div>
  );
}
