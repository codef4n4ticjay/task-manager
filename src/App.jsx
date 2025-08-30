// src/App.jsx
import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [timeEstimate, setTimeEstimate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load from localStorage once
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tasks");
      if (stored) setTasks(JSON.parse(stored));
    } catch (e) {
      console.error("Failed to parse tasks from localStorage", e);
    }
  }, []);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add or update
  const handleAddOrUpdate = () => {
    if (!title.trim()) return;

    if (editingId) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingId
            ? { ...t, text: title.trim(), time: timeEstimate.trim(), due: dueDate || null }
            : t
        )
      );
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: title.trim(),
        completed: false,
        time: timeEstimate.trim() || null,
        due: dueDate || null,
      };
      setTasks((prev) => [...prev, newTask]);
    }

    // reset inputs
    setTitle("");
    setTimeEstimate("");
    setDueDate("");
  };

  // Toggle complete reliably
  const toggleComplete = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  // Delete
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setTitle("");
      setTimeEstimate("");
      setDueDate("");
    }
  };

  // Start editing
  const startEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.text);
    setTimeEstimate(task.time || "");
    setDueDate(task.due || "");
    // Scroll to top / focus can be added if desired
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const formatDue = (d) => {
    if (!d) return null;
    try {
      return new Date(d).toLocaleDateString();
    } catch {
      return d;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* header (kept the Vite/React logos you liked) */}
      <div className="flex items-center gap-4 mb-6">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="w-10 h-10" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="w-10 h-10" alt="React logo" />
        </a>
        <h1 className="text-2xl font-bold">Advanced Task Manager</h1>
      </div>

      {/* Controls / Form */}
      <div className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-xl shadow-lg">
        <div className="mb-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            className="md:col-span-2 p-2 rounded text-black"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="p-2 rounded text-black"
            placeholder="Estimated time (e.g., 2h / 30m)"
            value={timeEstimate}
            onChange={(e) => setTimeEstimate(e.target.value)}
          />
          <input
            className="p-2 rounded text-black"
            type="date"
            value={dueDate || ""}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleAddOrUpdate}
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded font-bold"
          >
            {editingId ? "Update Task" : "Add Task"}
          </button>
          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setTitle("");
                setTimeEstimate("");
                setDueDate("");
              }}
              className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded"
            >
              Cancel Edit
            </button>
          )}
          <div className="ml-auto flex items-center gap-4 text-sm text-gray-300">
            <div>Progress: {completedCount}/{totalCount}</div>
            <div className="w-48 bg-gray-700 rounded h-3 overflow-hidden">
              <div
                className="bg-green-500 h-3"
                style={{ width: `${progressPercent}%` }}
                aria-hidden
              />
            </div>
          </div>
        </div>
      </div>

      {/* Task list */}
      <div className="max-w-3xl mx-auto mt-6 space-y-3">
        {tasks.length === 0 ? (
          <div className="text-gray-400 text-center p-6 bg-gray-800 rounded">No tasks yet.</div>
        ) : (
          tasks
            // optional: sort by due date (nulls last) then by id
            .slice()
            .sort((a, b) => {
              if (!a.due && !b.due) return a.id - b.id;
              if (!a.due) return 1;
              if (!b.due) return -1;
              return new Date(a.due) - new Date(b.due);
            })
            .map((task) => (
              <div
                key={task.id}
                className={`flex items-center justify-between p-4 rounded-lg shadow ${
                  task.completed ? "bg-green-800" : "bg-gray-800"
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* checkbox (controlled) */}
                  <input
                    type="checkbox"
                    checked={!!task.completed}
                    onChange={() => toggleComplete(task.id)}
                    className="mt-1 w-5 h-5 accent-green-400"
                  />

                  <div>
                    <div className={`font-semibold ${task.completed ? "line-through text-gray-200" : ""}`}>
                      {task.text}
                    </div>
                    <div className="text-sm text-gray-300">
                      {task.time && <span className="mr-3">⏳ {task.time}</span>}
                      {task.due && <span>📅 Due: {formatDue(task.due)}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startEdit(task)}
                    className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded text-sm font-bold"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm font-bold"
                  >
                    ❌ Delete
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
