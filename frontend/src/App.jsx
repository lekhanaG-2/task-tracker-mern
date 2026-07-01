import { useEffect, useMemo, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import { addTask, deleteTask, getTasks, updateTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('dueDate');
  const [toast, setToast] = useState('');

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      setToast(error.message || 'Could not load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredTasks = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const result = tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(normalizedSearch);
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    result.sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }

      if (sortBy === 'createdAt') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }

      return new Date(a.dueDate || '9999-12-31') - new Date(b.dueDate || '9999-12-31');
    });

    return result;
  }, [tasks, searchTerm, statusFilter, sortBy]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const pending = tasks.filter((task) => task.status === 'Pending').length;
    const inProgress = tasks.filter((task) => task.status === 'In Progress').length;
    const completed = tasks.filter((task) => task.status === 'Completed').length;

    return [
      { label: 'Total Tasks', value: total, icon: '📋', tone: 'indigo' },
      { label: 'Pending', value: pending, icon: '⏳', tone: 'amber' },
      { label: 'In Progress', value: inProgress, icon: '🚧', tone: 'blue' },
      { label: 'Completed', value: completed, icon: '✅', tone: 'green' },
    ];
  }, [tasks]);

  const handleSubmit = async (taskData) => {
    try {
      if (editingTask) {
        const updated = await updateTask(editingTask._id, taskData);
        setTasks((prev) => prev.map((task) => (task._id === updated._id ? updated : task)));
        setToast('Task updated successfully');
      } else {
        const created = await addTask(taskData);
        setTasks((prev) => [created, ...prev]);
        setToast('Task added successfully');
      }
      setEditingTask(null);
    } catch (error) {
      setToast(error.message || 'Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));
      setEditingTask((current) => (current?._id === id ? null : current));
      setToast('Task deleted successfully');
    } catch (error) {
      setToast(error.message || 'Unable to delete task');
    }
  };

  const handleStatusChange = async (id, status) => {
    const task = tasks.find((item) => item._id === id);
    if (!task) return;

    try {
      const updated = await updateTask(id, { ...task, status });
      setTasks((prev) => prev.map((item) => (item._id === id ? updated : item)));
      setToast('Status updated');
    } catch (error) {
      setToast(error.message || 'Unable to update status');
    }
  };

  return (
    <div className="app-shell">
      <header className="hero card">
        <div className="hero-copy">
          <p className="eyebrow">Full Stack Developer Internship</p>
          <h1>Task Tracker Dashboard</h1>
          <p className="hero-text">Stay on top of priorities, deadlines, and delivery progress in one polished workspace.</p>
        </div>
        <div className="hero-badge">
          <span className="hero-dot" />
          Live task overview
        </div>
      </header>

      {toast && <div className="toast">{toast}</div>}

      <section className="stats-grid" aria-label="Task statistics">
        {stats.map((stat) => (
          <article key={stat.label} className={`stat-card card ${stat.tone}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div>
              <p className="stat-label">{stat.label}</p>
              <h3>{stat.value}</h3>
            </div>
          </article>
        ))}
      </section>

      <main className="dashboard-layout">
        <TaskForm onSubmit={handleSubmit} editingTask={editingTask} onCancel={() => setEditingTask(null)} />

        <section className="content-panel">
          <FilterBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {loading ? (
            <div className="empty-state card">
              <div className="empty-icon">⏳</div>
              <h3>Loading your tasks...</h3>
              <p>Your latest work will appear here shortly.</p>
            </div>
          ) : (
            <TaskList tasks={filteredTasks} onEdit={setEditingTask} onDelete={handleDelete} onStatusChange={handleStatusChange} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
