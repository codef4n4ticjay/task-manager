import React from "react";
import TaskItem from "./TaskItem"; // Importing TaskItem to render individual tasks

// TaskList component takes tasks, toggleComplete, and deleteTask as props
export default function TaskList({ tasks, toggleComplete, deleteTask }) {
  return (
    <div className="space-y-4">
      {/* Map over tasks and render each one as a TaskItem */}
      {tasks.length === 0 ? (
        <p className="text-gray-400">No tasks added yet. Add a task above 👆</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id} // Unique key for React's reconciliation process
            task={task} // Pass task data to TaskItem
            toggleComplete={toggleComplete} // Pass function to toggle task completion
            deleteTask={deleteTask} // Pass function to delete task
          />
        ))
      )}
    </div>
  );
}
