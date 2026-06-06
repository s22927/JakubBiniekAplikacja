import { useTaskStore, selectAssignees } from "../zustand";
import type { TaskPriority, TaskStatus } from "../types/task";
import { useShallow } from "zustand/react/shallow";

export function TaskFilters() {
  const filters = useTaskStore((s) => s.filters);
  const setFilter = useTaskStore((s) => s.setFilter);
  const resetFilters = useTaskStore((s) => s.resetFilters);
  const assignees = useTaskStore(useShallow(selectAssignees));

  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="filter-search">Wyszukaj</label>
        <input
          id="filter-search"
          type="text"
          placeholder="Szukaj po tytule lub opisie..."
          value={filters.search}
          onChange={(e) => setFilter({ search: e.target.value })}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="filter-status">Status</label>
        <select
          id="filter-status"
          value={filters.status}
          onChange={(e) =>
            setFilter({ status: e.target.value as TaskStatus | "all" })
          }
        >
          <option value="all">Wszystkie</option>
          <option value="todo">Do zrobienia</option>
          <option value="in_progress">W trakcie</option>
          <option value="done">Zakończone</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-priority">Priorytet</label>
        <select
          id="filter-priority"
          value={filters.priority}
          onChange={(e) =>
            setFilter({ priority: e.target.value as TaskPriority | "all" })
          }
        >
          <option value="all">Wszystkie</option>
          <option value="low">Niski</option>
          <option value="medium">Średni</option>
          <option value="high">Wysoki</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-assigned">Przypisany</label>
        <select
          id="filter-assigned"
          value={filters.assigned}
          onChange={(e) => setFilter({ assigned: e.target.value })}
        >
          <option value="all">Wszyscy</option>
          {assignees.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <button className="filter-reset" onClick={resetFilters}>
        Resetuj filtry
      </button>
    </div>
  );
}
