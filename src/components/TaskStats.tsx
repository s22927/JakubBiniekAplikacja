import { observer } from "mobx-react-lite";
import { taskStore } from "../mobx";

export const TaskStats = observer(() => {
  const { todo, inProgress, done, total } = taskStore.taskCounts;

  return (
    <div className="statistics">
      <div className="card">
        <span className="value">{total}</span>
        <span className="label">Wszystkie</span>
      </div>
      <div className="card">
        <span className="value">{todo}</span>
        <span className="label">Do zrobienia</span>
      </div>
      <div className="card">
        <span className="value">{inProgress}</span>
        <span className="label">W trakcie</span>
      </div>
      <div className="card">
        <span className="value">{done}</span>
        <span className="label">Zakończone</span>
      </div>
    </div>
  );
});
