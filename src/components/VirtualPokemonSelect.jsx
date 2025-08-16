import React from "react";
import { FixedSizeList as List } from "react-window";

export default function VirtualPokemonSelect({
  options = [],
  value,
  onChange,
  placeholder = "Search & select Pokémon…",
  disabled = false,
  excludeIds = [],
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const containerRef = React.useRef(null);
  const listRef = React.useRef(null);
  const inputRef = React.useRef(null);

  const excludeSet = React.useMemo(
    () => new Set(excludeIds.filter(Boolean).map((x) => Number(x))),
    [excludeIds]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? options.filter(
          (o) => o.name.toLowerCase().includes(q) || String(o.id).startsWith(q)
        )
      : options;
    return base;
  }, [options, query]);

  const selected = React.useMemo(
    () => options.find((o) => String(o.id) === String(value)),
    [options, value]
  );

  const selectedIndex = React.useMemo(() => {
    if (!selected) return 0;
    const idx = filtered.findIndex((o) => o.id === selected.id);
    return idx < 0 ? 0 : idx;
  }, [filtered, selected]);

  // Close on outside click
  React.useEffect(() => {
    const onDown = (e) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  // Scroll to selected when opening
  React.useEffect(() => {
    if (open && listRef.current && selectedIndex > 0) {
      listRef.current.scrollToItem(selectedIndex, "center");
    }
  }, [open, selectedIndex]);

  const handlePick = (item) => {
    if (excludeSet.has(Number(item.id))) return;

    setOpen(false);
    setQuery("");

    setTimeout(() => {
      onChange?.(item.id);
    }, 0);

    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const first = filtered.find((x) => !excludeSet.has(Number(x.id)));
      if (first) handlePick(first);
    }
    if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  };

  // Close dropdown when a selection is made
  React.useEffect(() => {
    if (value && open) {
      setOpen(false);
      setQuery("");
    }
  }, [value]);

  const Row = ({ index, style }) => {
    const item = filtered[index];
    const isSelected = String(item.id) === String(value);
    const isExcluded = excludeSet.has(Number(item.id));

    return (
      <div style={style} className="px-2 py-1">
        <button
          type="button"
          onClick={() => handlePick(item)}
          disabled={isExcluded}
          className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
            isSelected
              ? "ring-2 ring-blue-400 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm"
              : "hover:bg-gradient-to-r hover:from-slate-700/50 hover:to-slate-600/50 hover:backdrop-blur-sm"
          } ${isExcluded ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
          aria-disabled={isExcluded}
          title={isExcluded ? "Already chosen by other trainer" : undefined}
        >
          <div className="relative">
            <img
              src={item.image}
              alt={item.name}
              className="w-10 h-10 object-contain flex-none filter drop-shadow-lg"
              loading="lazy"
            />
            {isSelected && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-slate-200 font-medium">
              <span className="text-slate-400 text-sm mr-2">#{item.id}</span>
              <span className="capitalize">{item.name}</span>
            </div>
            {isExcluded && (
              <span className="text-red-400 text-xs font-medium">
                (Already selected)
              </span>
            )}
          </div>
        </button>
      </div>
    );
  };

  return (
    <div className="w-full" ref={containerRef}>
      {/* Main Select Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (!open) {
            setOpen(true);
            setTimeout(() => {
              inputRef.current?.focus();
            }, 0);
          } else {
            setOpen(false);
            setQuery("");
          }
        }}
        className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 backdrop-blur-sm px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:bg-slate-700/50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {selected ? (
          <span className="flex items-center gap-3">
            <img
              src={selected.image}
              alt={selected.name}
              className="w-8 h-8 object-contain filter drop-shadow-lg"
              loading="lazy"
            />
            <span className="text-white">
              <span className="text-slate-400 text-sm mr-2">
                #{selected.id}
              </span>
              <span className="capitalize font-medium">{selected.name}</span>
            </span>
          </span>
        ) : (
          <span className="text-slate-400">{placeholder}</span>
        )}
        <div className="absolute inset-y-0 right-0 flex items-center pr-4">
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>

      {/* Inline Dropdown Content */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          open ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-slate-600/50 bg-slate-800/95 backdrop-blur-xl shadow-2xl overflow-hidden">
          {/* Search Input */}
          <div className="p-3 border-b border-slate-700/50">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search by name or number..."
                className="w-full rounded-lg border border-slate-600/50 bg-slate-700/50 backdrop-blur-sm px-4 py-3 pl-10 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg
                  className="w-5 h-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Pokemon List */}
          <div className="relative h-80 overflow-hidden">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-slate-400">
                <div className="text-2xl mb-2">🔍</div>
                <div>No Pokémon found</div>
                <div className="text-sm">Try a different search term</div>
              </div>
            ) : (
              <List
                ref={listRef}
                height={320}
                width="100%"
                itemCount={filtered.length}
                itemSize={64}
                className="scrollbar-thin scrollbar-track-slate-700/20 scrollbar-thumb-slate-600/50 hover:scrollbar-thumb-slate-500/70"
              >
                {Row}
              </List>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
