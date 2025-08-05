import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const moves = [
  { name: "rock", emoji: "🪨", color: "from-gray-500 to-gray-700" },
  { name: "paper", emoji: "📄", color: "from-blue-400 to-blue-600" },
  { name: "scissors", emoji: "✂️", color: "from-red-400 to-red-600" }
];

const GamePage: React.FC = () => {
  const [result, setResult] = useState<string | null>(null);
  const [playerChoice, setPlayerChoice] = useState<string | null>(null);
  const [computerChoice, setComputerChoice] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();

  // Get score from localStorage
  useEffect(() => {
    const savedScore = localStorage.getItem("gameScore");
    if (savedScore) {
      setScore(parseInt(savedScore));
    }
  }, []);

  const getComputerMove = () => {
    return moves[Math.floor(Math.random() * moves.length)];
  };

  const determineWinner = (player: string, computer: string) => {
    if (player === computer) return "tie";
    if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      return "win";
    }
    return "lose";
  };

  const handlePlay = async (move: string) => {
    setIsPlaying(true);
    setShowResult(false);
    setPlayerChoice(move);

    // Animate computer thinking
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const computerMove = getComputerMove();
    setComputerChoice(computerMove.name);

    const outcome = determineWinner(move, computerMove.name);
    
    if (outcome === "win") {
      setScore(prev => {
        const newScore = prev + 1;
        localStorage.setItem("gameScore", newScore.toString());
        return newScore;
      });
    }

    setResult(outcome);
    setShowResult(true);
    setIsPlaying(false);
  };

  const getResultMessage = (result: string) => {
    switch (result) {
      case "win": return "You Win! 🎉";
      case "lose": return "You Lose! 😢";
      case "tie": return "It's a Tie! 🤝";
      default: return "";
    }
  };

  const getResultColor = (result: string) => {
    switch (result) {
      case "win": return "text-green-500";
      case "lose": return "text-red-500";
      case "tie": return "text-yellow-500";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/10 text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {["🪨", "📄", "✂️"][Math.floor(Math.random() * 3)]}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Rock Paper Scissors</h1>
          <p className="text-blue-200 text-lg">Choose your move and challenge the computer!</p>
        </motion.div>

        {/* Score and Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
            <p className="text-white font-semibold">Score: <span className="text-green-400">{score}</span></p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/profile")}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            View Profile
          </motion.button>
        </motion.div>

        {/* Game Choices */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center space-x-8 mb-12"
        >
          {moves.map((move, index) => (
            <motion.button
              key={move.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ 
                scale: 1.1, 
                rotate: [0, 10, -10, 0],
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handlePlay(move.name)}
              disabled={isPlaying}
              className={`bg-gradient-to-br ${move.color} text-white text-4xl p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-4 border-white/20 hover:border-white/40`}
            >
              {move.emoji}
            </motion.button>
          ))}
        </motion.div>

        {/* Game State Display */}
        <AnimatePresence mode="wait">
          {showResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  {/* Player Choice */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-center"
                  >
                    <h3 className="text-white font-semibold mb-4">Your Choice</h3>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="text-6xl"
                    >
                      {moves.find(m => m.name === playerChoice)?.emoji}
                    </motion.div>
                  </motion.div>

                  {/* Result */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ duration: 0.5, repeat: 2 }}
                      className={`text-3xl font-bold ${getResultColor(result || "")} mb-2`}
                    >
                      {getResultMessage(result || "")}
                    </motion.div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowResult(false)}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold"
                    >
                      Play Again
                    </motion.button>
                  </motion.div>

                  {/* Computer Choice */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-center"
                  >
                    <h3 className="text-white font-semibold mb-4">Computer's Choice</h3>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6, type: "spring" }}
                      className="text-6xl"
                    >
                      {moves.find(m => m.name === computerChoice)?.emoji}
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center mt-8"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-white text-lg">Computer is thinking...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GamePage; 