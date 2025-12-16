import { motion } from "framer-motion";

interface Props {
  query: string;
  onQueryChange: (v: string) => void;

  filter: "all" | "pinned" | "recent";
  onFilterChange: (v: "all" | "pinned" | "recent") => void;

  sort: "newest" | "oldest";
  onSortChange: (v: "newest" | "oldest") => void;
}

const FILTERS: Array<{
  key: "all" | "pinned" | "recent";
  label: string;
}> = [
  { key: "all", label: "All" },
  { key: "pinned", label: "Pinned" },
  { key: "recent", label: "Recent" },
];

export default function NotesToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  sort,
  onSortChange,
}: Props) {
  return (
    <div className="mb-8 rounded-xl bg-white/70">
      {/* Search */}
      <input
        value={query}
        onChange={e => onQueryChange(e.target.value)}
        placeholder="Search title, content, tags..."
        className="mb-5 w-full rounded-2xl bg-gray-100 px-4 py-4 text-md 
                   focus:outline-none focus:ring"
      />

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Filter pills */}
        <div className="relative flex gap-2 rounded-2xl bg-gray-100 p-1">
          {FILTERS.map(f => {
            const isActive = filter === f.key;

            return (
              <button
                key={f.key}
                onClick={() => onFilterChange(f.key)}
                className="relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-filter-pill"
                    className="absolute inset-0 rounded-2xl bg-black"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}

                <motion.span
                  whileTap={{ scale: 0.95 }}
                  className={`relative z-10 block px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {f.label}
                </motion.span>
              </button>
            );
          })}
        </div>

        {/* Sort button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            onSortChange(sort === "newest" ? "oldest" : "newest")
          }
          className="rounded-2xl border bg-white px-4 py-2 text-sm 
                     text-gray-700 shadow-sm hover:bg-gray-50"
        >
          {sort === "newest" ? "Newest first" : "Oldest first"}
        </motion.button>
      </div>
    </div>
  );
}
