import { useAppSelector } from "../redux/hooks";
import { selectTaskCounts } from "../redux/selectors";

export function TaskStats() {
  const counts = useAppSelector(selectTaskCounts);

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
        <span className="value">{counts.in_progress}</span>
        <span className="label">W trakcie</span>
      </div>
      <div className="card">
        <span className="value">{counts.done}</span>
        <span className="label">Zakończone</span>
      </div>
    </div>
  );
}
