import React from "react";

// TaskItem component takes a task and deleteTask function as props
export default function TaskItem({ task, toggleComplete, deleteTask }) {
  return (
    <div
      className={`bg-gray-800 p-4 rounded-xl shadow-lg flex justify-between items-center ${
        task.completed ? "bg-green-500" : ""
      }`} // Changes background if task is completed
    >
      {/* Task title and details */}
      <div>
        {/* Task title */}
        <h2 className="font-bold text-white">{task.title}</h2>

        {/* Task due date */}
        {task.dueDate && (
          <p className="text-sm text-gray-400">Due: {task.dueDate}</p>
        )}

        {/* Task priority */}
        <p className={`text-sm ${task.priority === "High" ? "text-red-500" : task.priority === "Medium" ? "text-yellow-500" : "text-green-500"}`}>
          Priority: {task.priority}
        </p>

        {/* Task estimated time */}
        {task.estimate && (
          <p className="text-sm text-gray-400">Estimate: {task.estimate}</p>
        )}
      </div>

      {/* Checkbox to toggle task completion */}
      <input
        type="checkbox"
        checked={task.completed} // Checked if task is completed
        onChange={() => toggleComplete(task.id)} // Toggle completion status
        className="w-6 h-6 rounded-full cursor-pointer"
      />

      {/* Delete button */}
      <button
        onClick={() => deleteTask(task.id)} // Calls deleteTask function on click
        className="bg-red-500 text-white p-2 rounded-full"
      >
        ❌
      </button>
    </div>
  );
}
