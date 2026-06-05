interface TaskStatsProps {
  counts: {
    todo: number;
    inProgress: number;
    done: number;
    total: number;
  };
}

export function TaskStats({ counts }: TaskStatsProps) {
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
