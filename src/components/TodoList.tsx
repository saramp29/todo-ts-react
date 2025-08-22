import { useState } from "react";
import type { Task } from "../types";

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTask = () => {
    if (!title.trim()) return;
    const newTask: Task = {
      id: tasks.length + 1,
      title,
      description,
      isCompleted: false,
    };
    setTasks((prev) => [...prev, newTask]);
    setTitle("");
    setDescription("");
  };

  const handleToggle = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };

  return (
    <div>
      <div className="min-w-2xl mx-auto  p-6 rounded-xl shadow-lg bg-white">
        <h1 className="text-2xl font-bold mb-4 text-left">To Do List</h1>

        <div className="flex flex-col gap-2 mb-4">
          <input
            type="text"
            className="border p-2 rounded-xl focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New task title..."
          />
          <input
            type="text"
            className="border p-2 rounded-xl focus:ring-blue-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="task description (optional)..."
          />
          <button
            onClick={handleAddTask}
            className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
          >
            Add Task
          </button>
        </div>
      </div>

      {/* list */}
      <div className="min-w-2xl mx-auto mt-3  p-6 rounded-xl shadow-lg bg-white">
        <h1 className="text-2xl font-bold mb-2 text-left">Your List :</h1>

        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center justify-between p-3 rounded-xl border ${
                task.isCompleted ? "bg-green-100 line-through" : "bg-gray-50"
              }`}
            >
              <p className="font-medium">{task.title}</p>
              {task.description && (
                <p className="text-sm text-gray-500">{task.description}</p>
              )}

              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => handleToggle(task.id)}
                className="w-5 h-5 accent-green-500 rounded"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
