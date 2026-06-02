"use client";

import { useState, useRef } from "react";

interface TodoFormProps {
  onAdd: (text: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value.trim());
      setValue("");
      inputRef.current?.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 rounded-xl border border-indigo-100 bg-white/80 
          text-slate-700 placeholder-slate-300 shadow-sm
          focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
          transition-all duration-200"
        autoFocus
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="px-5 py-3 rounded-xl font-semibold text-white text-sm
          bg-gradient-to-r from-indigo-500 to-violet-500
          shadow-md shadow-indigo-200
          hover:from-indigo-600 hover:to-violet-600
          hover:shadow-lg hover:shadow-indigo-300
          active:scale-95
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:from-indigo-500 disabled:hover:to-violet-500
          transition-all duration-200"
      >
        Add
      </button>
    </form>
  );
}
