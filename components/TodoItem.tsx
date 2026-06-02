"use client";

import { useState } from "react";
import { Todo } from "@/lib/types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [leaving, setLeaving] = useState(false);

  const handleDelete = () => {
    setLeaving(true);
    setTimeout(() => onDelete(todo.id), 240);
  };

  return (
    <div
      className={`
        group flex items-center gap-3 p-4 rounded-xl
        bg-white/70 backdrop-blur-sm
        border border-white/80 shadow-sm
        hover:shadow-md hover:bg-white/90
        transition-all duration-200
        ${leaving ? "animate-fadeOut" : "animate-fadeIn"}
      `}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
        className={`
          flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
          transition-all duration-200
          ${
            todo.completed
              ? "bg-gradient-to-br from-indigo-500 to-violet-500 border-indigo-500 shadow-sm shadow-indigo-200"
              : "border-slate-300 hover:border-indigo-400"
          }
        `}
      >
        {todo.completed && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Text */}
      <span
        className={`
          flex-1 text-sm leading-relaxed select-none
          transition-all duration-200
          ${
            todo.completed
              ? "line-through text-slate-400"
              : "text-slate-700"
          }
        `}
      >
        {todo.text}
      </span>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        aria-label="Delete todo"
        className="
          flex-shrink-0 opacity-0 group-hover:opacity-100
          w-7 h-7 rounded-lg flex items-center justify-center
          text-slate-300 hover:text-red-400 hover:bg-red-50
          transition-all duration-150
        "
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
