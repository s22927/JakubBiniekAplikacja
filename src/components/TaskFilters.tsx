import { useTaskContext } from "../context-api";
import { getUniqueAssignees } from "../shared/mockApi";
import type { TaskPriority, TaskStatus } from "../types/task";

export function TaskFilters() {
  const { state, dispatch } = useTaskContext();
  const { filters } = state;
  const assignees = getUniqueAssignees();

  const handleSearchChange = (search: string) => {
    dispatch({ type: "SET_FILTER", payload: { search } });
  };

  const handleStatusChange = (status: TaskStatus | "all") => {
    dispatch({ type: "SET_FILTER", payload: { status } });
  };

  const handlePriorityChange = (priority: TaskPriority | "all") => {
    dispatch({ type: "SET_FILTER", payload: { priority } });
  };

  const handleAssignedChange = (assigned: string | "all") => {
    dispatch({ type: "SET_FILTER", payload: { assigned } });
  };

  const handleReset = () => {
    dispatch({ type: "RESET_FILTERS" });
  };

  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="filter-search">Wyszukaj</label>
        <input
          id="filter-search"
          type="text"
          placeholder="Szukaj po tytule lub opisie..."
          value={filters.search}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="filter-status">Status</label>
        <select
          id="filter-status"
          value={filters.status}
          onChange={(e) =>
            handleStatusChange(e.target.value as TaskStatus | "all")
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
            handlePriorityChange(e.target.value as TaskPriority | "all")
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
          onChange={(e) => handleAssignedChange(e.target.value)}
        >
          <option value="all">Wszyscy</option>
          {assignees.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <button className="filter-reset" onClick={handleReset}>
        Resetuj filtry
      </button>
    </div>
  );
}
