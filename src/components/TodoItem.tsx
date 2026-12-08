import type { Todo } from "@/lib/Todo";

interface Props {
  todo: Todo;
  onComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ todo, onComplete, onDelete }: Props) {
  return (
    <li className="group flex items-center gap-3 rounded-xl border border-slate-100 px-4 py-3 transition hover:border-slate-200 hover:bg-slate-50">
      <button
        onClick={() => onComplete(todo.id)}
        disabled={todo.completed}
        aria-label="Complete todo"
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
          todo.completed
            ? "border-emerald-500 bg-emerald-500 text-white"
            : "border-slate-300 hover:border-indigo-500"
        }`}
      >
        {todo.completed && "✓"}
      </button>

      <span
        className={`flex-1 transition ${
          todo.completed ? "text-slate-400 line-through" : "text-slate-800"
        }`}
      >
        {todo.title}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        aria-label="Delete todo"
        className="rounded-lg px-2 py-1 text-slate-400 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover:opacity-100"
      >
        ✕
      </button>
    </li>
  );
}
