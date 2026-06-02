"use client";

import TodoForm from "@/components/TodoForm";
import TodoItem from "@/components/TodoItem";
import FilterBar from "@/components/FilterBar";
import { useTodos } from "@/lib/useTodos";

export default function Home() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    activeCount,
    completedCount,
    hydrated,
  } = useTodos();

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-start pt-16 pb-24 px-4
      bg-gradient-to-br from-indigo-50 via-violet-50 to-pink-50">

      {/* Decorative blobs */}
      <div className="pointer-events-none fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="mb-8 text-center animate-fadeIn">
        <div className="text-5xl mb-3">✅</div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
          My Todos
        </h1>
        <p className="text-slate-400 text-sm mt-1">Stay focused, stay productive.</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-md">
        <div className="rounded-2xl bg-white/60 backdrop-blur-md border border-white/80 shadow-xl shadow-indigo-100/50 overflow-hidden">

          {/* Input section */}
          <div className="p-5 border-b border-indigo-50">
            <TodoForm onAdd={addTodo} />
          </div>

          {/* Filter bar */}
          {hydrated && (
            <div className="px-5 py-3 border-b border-indigo-50">
              <FilterBar
                filter={filter}
                onFilterChange={setFilter}
                activeCount={activeCount}
                completedCount={completedCount}
                onClearCompleted={clearCompleted}
              />
            </div>
          )}

          {/* Todo list */}
          <div className="p-4 space-y-2 min-h-[120px] max-h-[420px] overflow-y-auto">
            {!hydrated ? (
              // Loading skeleton
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-14 rounded-xl bg-slate-100/60 animate-pulse"
                    style={{ opacity: 1 - i * 0.2 }}
                  />
                ))}
              </div>
            ) : todos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-fadeIn">
                <div className="text-4xl mb-3 opacity-30">
                  {filter === "completed" ? "🎉" : filter === "active" ? "🌿" : "📋"}
                </div>
                <p className="text-slate-400 text-sm font-medium">
                  {filter === "completed"
                    ? "No completed tasks yet"
                    : filter === "active"
                    ? "No active tasks!"
                    : "Nothing here yet. Add your first task!"}
                </p>
              </div>
            ) : (
              todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))
            )}
          </div>
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-slate-300 mt-4">
          Tasks are saved in your browser automatically ✦
        </p>
      </div>
    </main>
  );
}
