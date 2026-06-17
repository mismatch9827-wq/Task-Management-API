import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://127.0.0.1:8000';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [deadline, setDeadline] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/tasks/`);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Cannot connect to FastAPI. Please ensure your backend server is active.');
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const taskPayload = {
      title,
      description: description || null,
      priority: priority || null,
      deadline: deadline || null,
    };

    try {
      if (editingTaskId) {
        const response = await fetch(`${API_BASE_URL}/tasks/${editingTaskId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskPayload),
        });
        if (!response.ok) throw new Error('Failed to update task');
        const updatedTask = await response.json();
        setTasks(tasks.map(t => t.id === editingTaskId ? updatedTask : t));
        setEditingTaskId(null);
      } else {
        const response = await fetch(`${API_BASE_URL}/tasks/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...taskPayload, completed: false }),
        });
        if (!response.ok) throw new Error('Failed to create task');
        const newTask = await response.json();
        setTasks([newTask, ...tasks]);
      }
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleComplete = async (task) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      });
      if (!response.ok) throw new Error('Failed to alter status');
      const updatedTask = await response.json();
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete task');
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setTitle(task.title);
    setDescription(task.description || '');
    setPriority(task.priority || 'Medium');
    setDeadline(task.deadline || '');
  };

  const resetForm = () => {
    setEditingTaskId(null);
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setDeadline('');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6 md:p-12 font-sans selection:bg-cyan-500 selection:text-neutral-950">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 border-b border-neutral-800 pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-cyan-400">Task Workspace</h1>
            <p className="text-neutral-400 text-sm mt-1">Manage database objects effortlessly.</p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-lg text-xs font-mono text-cyan-400">
            FastAPI + MongoDB
          </div>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm">
            <strong>Status Notice:</strong> {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800">
              <h2 className="text-xl font-bold text-neutral-200 mb-6">
                {editingTaskId ? '📝 Edit Task' : '➕ Create New Task'}
              </h2>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase mb-2">Task Title *</label>
                  <input
                    type="text" required value={title} onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter title..." className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-neutral-200 text-sm focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase mb-2">Description</label>
                  <textarea
                    rows="3" value={description} onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter description..." className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-neutral-200 text-sm resize-none focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 uppercase mb-2">Priority</label>
                    <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-3 text-neutral-200 text-sm focus:outline-none focus:border-cyan-500 transition">
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 uppercase mb-2">Deadline</label>
                    <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2.5 text-neutral-200 text-sm focus:outline-none focus:border-cyan-500 transition" />
                  </div>
                </div>
                <div className="pt-4 flex flex-col gap-2">
                  <button type="submit" className="w-full bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold py-3 px-4 rounded-xl text-sm transition shadow-md cursor-pointer">
                    {editingTaskId ? 'Save Changes' : 'Publish Task'}
                  </button>
                  {editingTaskId && (
                    <button type="button" onClick={resetForm} className="w-full bg-neutral-800 text-neutral-300 py-2.5 px-4 rounded-xl text-sm cursor-pointer hover:bg-neutral-700 transition">Cancel</button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-neutral-200">📂 Active Records ({tasks.length})</h2>
            {loading ? (
              <div className="py-10 text-neutral-500 text-sm animate-pulse">Connecting to backend stream...</div>
            ) : tasks.length === 0 ? (
              <div className="border border-dashed border-neutral-800 rounded-2xl py-10 text-center text-neutral-500 text-sm">No tasks found in collection.</div>
            ) : (
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div key={task.id} className={`p-4 rounded-xl border flex items-start gap-4 transition ${task.completed ? 'bg-neutral-950/40 border-neutral-900 opacity-50' : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'}`}>
                    <button onClick={() => toggleComplete(task)} className={`mt-1 h-5 w-5 rounded-full border flex items-center justify-center text-xs cursor-pointer transition ${task.completed ? 'bg-cyan-500 border-cyan-500 text-neutral-950' : 'border-neutral-600 hover:border-cyan-500'}`}>
                      {task.completed && '✓'}
                    </button>
                    <div className="flex-1">
                      <h3 className={`text-base font-semibold ${task.completed ? 'line-through text-neutral-500' : 'text-neutral-100'}`}>{task.title}</h3>
                      {task.description && <p className="text-sm text-neutral-400 mt-1">{task.description}</p>}
                      <div className="text-xs text-neutral-500 mt-2 font-mono">Priority: {task.priority} | ID: {task.id}</div>
                    </div>
                    <div className="flex gap-3 ml-2 self-start pt-1">
                      <button onClick={() => startEditing(task)} disabled={task.completed} className="text-sm opacity-70 hover:opacity-100 disabled:opacity-20 cursor-pointer" title="Edit">✏️</button>
                      <button onClick={() => deleteTask(task.id)} className="text-sm opacity-70 hover:opacity-100 cursor-pointer" title="Delete">🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
