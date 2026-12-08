"use client";

import { useState, type FormEvent } from "react";
import { TodoList } from "@/lib/TodoList";
import type { Todo } from "@/lib/Todo";
import { TodoItem } from "./TodoItem";

export function TodoApp() {
  const [todoList] = useState(() => new TodoList());
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    setTodos(todoList.getTodos());
  }

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    try {
      todoList.addTodo(title);
      setTitle("");
      setError(null);
      refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  function handleComplete(id: number) {
    todoList.completeTodo(id);
    refresh();
  }

  function handleDelete(id: number) {
    todoList.deleteTodo(id);
    refresh();
  }

  const openCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-indigo-200/50">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Todos</h1>
        <p className="mt-1 text-sm text-slate-500">
          {todos.length === 0 ? "Nothing planned yet" : `${openCount} of ${todos.length} open`}
        </p>
      </header>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
        />
        <button className="rounded-xl bg-indigo-600 px-5 font-semibold text-white transition hover:bg-indigo-500 active:scale-95">
          Add
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-rose-500">{error}</p>}

      <ul className="mt-6 space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onComplete={handleComplete}
            onDelete={handleDelete}
          />
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="mt-8 text-center text-sm text-slate-400">Add your first todo above ✨</p>
      )}
    </div>
  );
}
