import React from "react";

export const Leaderboard: React.FC<{ leaderboard: { address: string; score: number }[] }> = ({ leaderboard }) => (
  <div className="p-4 w-full max-w-md mx-auto mt-10 bg-gray-50 rounded-xl shadow-xl">
    <h2 className="text-2xl font-bold text-center mb-6 animate-fade-in-down">Leaderboard</h2>
    <ul>
      {leaderboard.sort((a, b) => b.score - a.score).map((entry, i) => (
        <li
          key={entry.address}
          className={`flex justify-between items-center py-3 px-4 mb-2 rounded-lg border-l-4 ${i === 0 ? "bg-yellow-100 border-yellow-500" : i === 1 ? "bg-gray-100 border-gray-500" : "bg-white border-gray-200"}`}
        >
          <span className="font-semibold">{entry.address.slice(0, 8)}…</span>
          <span className="font-bold">{entry.score}</span>
        </li>
      ))}
    </ul>
  </div>
);
