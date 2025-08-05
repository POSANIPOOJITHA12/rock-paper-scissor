import React from "react";

export const Profile: React.FC<{ address: string; score: number; leaderboard: { address: string; score: number }[] }> = ({
  address,
  score,
  leaderboard,
}) => {
  const position = leaderboard.sort((a, b) => b.score - a.score).findIndex((u) => u.address === address) + 1;

  return (
    <div className="flex flex-col items-center mt-10 animate-fade-in-up">
      <div className="text-lg font-bold mb-2">Wallet: {address.slice(0, 8)}…</div>
      <div className="text-xl font-semibold mb-4">Best Score: <span className="text-green-700">{score}</span></div>
      <div className="text-md font-medium">
        Your position on <span className="font-bold text-blue-600">Leaderboard:</span> <span className="text-pink-600">{position}</span>
      </div>
    </div>
  );
};
