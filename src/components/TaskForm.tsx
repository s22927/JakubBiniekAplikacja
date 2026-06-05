import { useState } from "react";
import { useTaskContext } from "../context-api";
import type { Task, TaskPriority } from "../types/task";

export function TaskForm() {
  const { dispatch } = useTaskContext();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [assigned, setAssigned] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      priority,
      assigned: assigned.trim() || "Nieprzypisany",
      status: "todo",
      createdAt: Date.now(),
    };

    dispatch({ type: "ADD_TASK", payload: newTask });

    setTitle("");
    setDescription("");
    setPriority("medium");
    setAssigned("");
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <button className="form-toggle" onClick={() => setIsExpanded(true)}>
        Dodaj nowe zadanie
      </button>
    );
  }

  return (
    <div className="task-form">
      <h3>Nowe zadanie</h3>
      <div className="form-field">
        <label htmlFor="task-title">Tytuł</label>
        <input
          id="task-title"
          type="text"
          placeholder="Tytuł zadania"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="task-description">Opis</label>
        <textarea
          id="task-description"
          placeholder="Opis zadania"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="task-priority">Priorytet</label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
          >
            <option value="low">Niski</option>
            <option value="medium">Średni</option>
            <option value="high">Wysoki</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="task-assigned">Przypisz do</label>
          <input
            id="task-assigned"
            type="text"
            placeholder="Imię i nazwisko"
            value={assigned}
            onChange={(e) => setAssigned(e.target.value)}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={handleSubmit} disabled={!title.trim()}>
          Dodaj zadanie
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() => setIsExpanded(false)}
        >
          Anuluj
        </button>
      </div>
    </div>
  );
}
