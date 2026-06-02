"use client";

import { FilterType } from "@/lib/types";

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Done", value: "completed" },
];

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-2">
      {/* Filter tabs */}
      <div className="flex gap-1 p-1 bg-slate-100/80 rounded-lg">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`
              px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200
              ${
                filter === f.value
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }
            `}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Right side: count + clear */}
      <div className="flex items-center gap-3 text-xs text-slate-400">
        <span>
          {activeCount} {activeCount === 1 ? "item" : "items"} left
        </span>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-slate-400 hover:text-red-400 transition-colors duration-150 underline underline-offset-2"
          >
            Clear done
          </button>
        )}
      </div>
    </div>
  );
}
