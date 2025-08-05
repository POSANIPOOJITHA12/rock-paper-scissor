import React, { useState } from "react";
import { motion } from "framer-motion";

const moves = ["rock", "paper", "scissors"];

export const Game: React.FC<{ address: string; onResult: (score: number) => void }> = ({ address, onResult }) => {
  const [result, setResult] = useState<string | null>(null);
  const [player, setPlayer] = useState<string | null>(null);
  const [computer, setComputer] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);

  const handlePlay = (move: string) => {
    const cpuMove = moves[Math.floor(Math.random() * moves.length)];
    setPlayer(move);
    setComputer(cpuMove);

    let outcome: string;
    if (move === cpuMove) {
      outcome = "It's a tie!";
    } else if (
      (move === "rock" && cpuMove === "scissors") ||
      (move === "paper" && cpuMove === "rock") ||
      (move === "scissors" && cpuMove === "paper")
    ) {
      outcome = "You win!";
      setScore(score + 1);
      onResult(score + 1);
    } else {
      outcome = "You lose!";
    }
    setResult(outcome);
  };

  return (
    <div className="flex flex-col items-center mt-10 space-y-6">
      {/* Animated Choices */}
      <div className="flex space-x-6 mb-8">
        {moves.map((move) => (
          <motion.button
            whileHover={{ scale: 1.15, rotate: [0, 13, -13, 0] }}
            whileTap={{ scale: 0.95 }}
            key={move}
            className="bg-gradient-to-bl from-yellow-400 via-pink-400 to-purple-600 text-xl font-semibold px-6 py-2 rounded-xl shadow-xl hover:-translate-y-2 transition"
            onClick={() => handlePlay(move)}
            aria-label={move}
          >
            {move.charAt(0).toUpperCase() + move.slice(1)}
          </motion.button>
        ))}
      </div>
      {/* Animated Game State */}
      <motion.div className="p-6 min-w-[300px] rounded-xl bg-white bg-opacity-80 shadow-lg flex flex-col space-y-2 items-center"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}>
        <div className="font-semibold">Your Choice: <span className="text-blue-500">{player}</span></div>
        <div className="font-semibold">Computer's Choice: <span className="text-red-500">{computer}</span></div>
        <div className="text-lg font-bold mt-2">{result}</div>
        <div className="font-semibold mt-3">Your Score: <span className="text-green-600">{score}</span></div>
      </motion.div>
    </div>
  );
};
