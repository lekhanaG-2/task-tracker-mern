function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  const priorityClass = `priority-badge ${task.priority?.toLowerCase()}`;

  return (
    <article className="task-card card">
      <div className="task-card-header">
        <div className="task-title-wrap">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
        <span className={priorityClass}>{task.priority}</span>
      </div>

      <div className="task-meta">
        <span className="status-pill">{task.status}</span>
        <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</span>
      </div>

      <div className="task-actions">
        <label className="status-select-label">
          <span>Status</span>
          <select value={task.status} onChange={(e) => onStatusChange(task._id, e.target.value)}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <div className="button-group">
          <button className="secondary-btn" onClick={() => onEdit(task)}>
            ✎ Edit
          </button>
          <button className="danger-btn" onClick={() => onDelete(task._id)}>
            🗑 Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskItem;
