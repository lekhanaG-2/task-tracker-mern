import { useEffect, useState } from 'react';

const initialState = {
  title: '',
  description: '',
  status: 'Pending',
  priority: 'Medium',
  dueDate: '',
};

function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        status: editingTask.status || 'Pending',
        priority: editingTask.priority || 'Medium',
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : '',
      });
    } else {
      setFormData(initialState);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.title.trim()) nextErrors.title = 'Title is required';
    if (!formData.description.trim()) nextErrors.description = 'Description is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <form className="card form-card" onSubmit={submitHandler}>
      <div className="form-header">
        <div>
          <p className="section-kicker">Task editor</p>
          <h2>{editingTask ? 'Edit Task' : 'Create Task'}</h2>
        </div>
        {editingTask && (
          <button type="button" className="secondary-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <p className="form-helper">Capture task details and keep your project timeline organized.</p>

      <label>
        Title
        <input name="title" value={formData.title} onChange={handleChange} placeholder="Enter task title" />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </label>

      <label>
        Description
        <textarea name="description" value={formData.description} onChange={handleChange} rows="3" placeholder="Add a short description" />
        {errors.description && <span className="error-text">{errors.description}</span>}
      </label>

      <div className="inline-fields">
        <label>
          Status
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <label>
          Priority
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>
      </div>

      <label>
        Due Date
        <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
      </label>

      <button type="submit" className="primary-btn">
        {editingTask ? 'Update Task' : 'Add Task'}
      </button>
    </form>
  );
}

export default TaskForm;
