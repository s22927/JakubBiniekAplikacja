import { observer } from "mobx-react-lite";
import { taskStore } from "../mobx";
import { TaskItem } from "./TaskItem";

export const TaskList = observer(() => {
  const { filteredTasks } = taskStore;

  if (filteredTasks.length === 0) {
    return <p className="empty-state">Brak zadań spełniających kryteria.</p>;
  }

  return (
    <div className="list">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
});
