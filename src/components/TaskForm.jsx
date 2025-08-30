// import useState hook from React to manage local component state
import { useState } from "react";

// TaskForm component accepts a prop called `addTask` (function to add new task to the list)
export default function TaskForm({ addTask }) {
  // useState to store the form fields as an object
  const [form, setForm] = useState({
    title: "",       // Task title
    dueDate: "",     // Optional due date
    priority: "Medium", // Default priority
    estimate: ""     // Estimated time (optional)
  });

  // handleChange updates the form state when user types/selects something
  const handleChange = (e) => {
    // [e.target.name] dynamically selects the key in the form object
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handleSubmit runs when the user submits the form
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    if (!form.title) return; // Do not allow empty titles

    // Call the addTask function passed as a prop with the new task
    addTask({
      ...form,           // all current form fields
      id: Date.now(),    // unique ID for this task
      completed: false   // default completed state
    });

    // Reset the form fields after submission
    setForm({ title: "", dueDate: "", priority: "Medium", estimate: "" });
  };

  return (
    // Form wrapper
    <form
      onSubmit={handleSubmit} // Runs handleSubmit on submit
      className="grid gap-3 max-w-md bg-gray-800 p-4 rounded-xl shadow-lg"
    >
      {/* Task title input */}
      <input
        type="text"
        name="title"             // Matches the key in form state
        value={form.title}       // Controlled input
        onChange={handleChange}  // Updates state on typing
        placeholder="Task title"
        className="p-2 rounded bg-gray-700 outline-none text-white"
        required
      />

      {/* Due date input */}
      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
        className="p-2 rounded bg-gray-700 outline-none text-white"
      />

      {/* Priority dropdown */}
      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
        className="p-2 rounded bg-gray-700 outline-none text-white"
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      {/* Estimated time input */}
      <input
        type="text"
        name="estimate"
        value={form.estimate}
        onChange={handleChange}
        placeholder="Estimated time (e.g., 30 mins)"
        className="p-2 rounded bg-gray-700 outline-none text-white"
      />

      {/* Submit button */}
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 rounded p-2 font-bold"
      >
        Add Task
      </button>
    </form>
  );
}
