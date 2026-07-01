import TaskItem from './TaskItem';

function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  if (!tasks.length) {
    return (
      <div className="empty-state card">
        <div className="empty-icon">✨</div>
        <h3>No tasks found</h3>
        <p>Add your first task to start building a focused workflow.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} onStatusChange={onStatusChange} />
      ))}
    </div>
  );
}

export default TaskList;
