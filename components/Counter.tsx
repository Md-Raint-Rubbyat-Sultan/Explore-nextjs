"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-gray-800">Counter</h1>

        <div className="text-5xl font-semibold text-blue-600">{count}</div>

        <div className="flex gap-4">
          <button
            onClick={() => setCount((c) => c - 1)}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Decrease
          </button>

          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500 transition"
          >
            Reset
          </button>

          <button
            onClick={() => setCount((c) => c + 1)}
            className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  );
}
