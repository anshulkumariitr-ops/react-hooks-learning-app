
"use client";

import Link from "next/link";
import { useState, useEffect, useMemo, useRef } from "react";

type Task = {
  id: number;
  title: string;
  priority: string;
  completed: boolean;
};

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loaded, setLoaded] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Load saved tasks from localStorage
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("my-tasks");

      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch {
      console.error("Could not load saved tasks.");
    }

    setLoaded(true);
  }, []);

  // Save tasks after they have loaded
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("my-tasks", JSON.stringify(tasks));
    }
  }, [tasks, loaded]);

  // Add task
  function addTask() {
    if (!task.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: task.trim(),
      priority,
      completed: false,
    };

    setTasks((previous) => [...previous, newTask]);
    setTask("");
    inputRef.current?.focus();
  }

  // Delete task
  function deleteTask(id: number) {
    setTasks((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  // Complete task
  function toggleTask(id: number) {
    setTasks((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  // Edit task
  function editTask(id: number, oldTitle: string) {
    const updatedTitle = window.prompt("Edit your task:", oldTitle);

    if (updatedTitle?.trim()) {
      setTasks((previous) =>
        previous.map((item) =>
          item.id === id
            ? { ...item, title: updatedTitle.trim() }
            : item
        )
      );
    }
  }

  // Search and filter
  const filteredTasks = useMemo(() => {
    return tasks.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Completed" && item.completed) ||
        (filter === "Pending" && !item.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const completedCount = tasks.filter(
    (item) => item.completed
  ).length;

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-lg">

        {/* Navigation button */}
        <div className="mb-6 flex justify-end">
          <Link
            href="/aniket"
            className="rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
          >
            Go to Aniket Page →
          </Link>
        </div>

        <h1 className="mb-2 text-center text-3xl font-bold text-blue-700">
          My Improved To-Do Application
        </h1>

        <p className="mb-6 text-center text-slate-500">
          Organize your daily tasks
        </p>

        {/* Dashboard */}
        <div className="mb-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-blue-50 p-4">
            <h2 className="text-2xl font-bold">{tasks.length}</h2>
            <p>Total</p>
          </div>

          <div className="rounded-lg bg-yellow-50 p-4">
            <h2 className="text-2xl font-bold">
              {tasks.length - completedCount}
            </h2>
            <p>Pending</p>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <h2 className="text-2xl font-bold">
              {completedCount}
            </h2>
            <p>Completed</p>
          </div>
        </div>

        {/* Add Task */}
        <div className="mb-5">
          <input
            ref={inputRef}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
            placeholder="Enter your task..."
            className="w-full rounded-lg border p-3"
          />

          <div className="mt-3 flex flex-wrap gap-2">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="rounded-lg border p-3"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <button
              onClick={addTask}
              className="flex-1 rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
            >
              + Add Task
            </button>
          </div>
        </div>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="mb-4 w-full rounded-lg border p-3"
        />

        {/* Filters */}
        <div className="mb-5 flex gap-2">
          {["All", "Pending", "Completed"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2 ${
                filter === item
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
            >
              <div className="flex flex-1 items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTask(item.id)}
                />

                <div>
                  <p
                    className={`font-semibold ${
                      item.completed
                        ? "text-slate-400 line-through"
                        : ""
                    }`}
                  >
                    {item.title}
                  </p>

                  <span
                    className={`text-xs font-bold ${
                      item.priority === "High"
                        ? "text-red-600"
                        : item.priority === "Medium"
                        ? "text-orange-500"
                        : "text-green-600"
                    }`}
                  >
                    {item.priority} Priority
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => editTask(item.id, item.title)}
                  className="rounded bg-yellow-100 px-3 py-2 text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(item.id)}
                  className="rounded bg-red-100 px-3 py-2 text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <p className="py-8 text-center text-slate-400">
              No tasks found. Add your first task!
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
