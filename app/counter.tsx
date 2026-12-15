"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-4">
      <span className="text-3xl font-semibold tabular-nums">{count}</span>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-md bg-black px-4 py-2 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        Increment
      </button>
    </div>
  );
}
