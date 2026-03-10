"use client";
import { type ChangeEventHandler, useEffect, useState } from "react";

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

const IndexPage = () => {
  const [newTitle, setNewTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setNewTitle(event.target.value);
  };

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: Todo[]) => setTodos(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const addTodo = async () => {
    if (!newTitle.trim()) return;
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, completed: false, userId: 1 }),
      });
      const created: Todo = await res.json();
      setTodos([created, ...todos]);
      setNewTitle("");
    } catch (err) {
      console.error(err);
      setError("Failed to add todo");
    }
  };

  return (
    <main className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-extrabold text-center mb-6 text-gray-800">
        Todos
      </h1>

      <div className="flex mb-4 gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={handleChange}
          placeholder=""
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </div>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : (
        <ul className="space-y-2">
          {todos.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center bg-gray-100 p-3 rounded-lg"
            >
              <span className={t.completed ? "line-through text-gray-500" : ""}>
                {t.title}
              </span>
              {t.completed && (
                <span className="text-green-600 text-sm font-medium">Done</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default IndexPage;
