import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface LeaderboardEntry {
  address: string;
  score: number;
  gamesPlayed: number;
  winRate: number;
}

const ProfilePage: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userStats, setUserStats] = useState<LeaderboardEntry | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Load leaderboard from localStorage
    const loadLeaderboard = () => {
      const savedLeaderboard = localStorage.getItem("leaderboard");
      const savedScore = localStorage.getItem("gameScore");
      
      if (savedLeaderboard) {
        const parsed = JSON.parse(savedLeaderboard);
        setLeaderboard(parsed);
        
        // Find current user stats
        const currentUser = parsed.find((entry: LeaderboardEntry) => 
          entry.address === "Current User"
        );
        if (currentUser) {
          setUserStats(currentUser);
        } else if (savedScore) {
          // Create user stats if not exists
          const userEntry: LeaderboardEntry = {
            address: "Current User",
            score: parseInt(savedScore),
            gamesPlayed: Math.floor(Math.random() * 50) + 10,
            winRate: Math.floor(Math.random() * 30) + 40
          };
          setUserStats(userEntry);
        }
      } else {
        // Create sample leaderboard
        const sampleData: LeaderboardEntry[] = [
          { address: "0x1234...5678", score: 25, gamesPlayed: 45, winRate: 65 },
          { address: "0x8765...4321", score: 22, gamesPlayed: 38, winRate: 58 },
          { address: "0xabcd...efgh", score: 19, gamesPlayed: 42, winRate: 45 },
          { address: "0x9876...5432", score: 16, gamesPlayed: 35, winRate: 46 },
          { address: "0xfedc...ba98", score: 12, gamesPlayed: 28, winRate: 43 }
        ];
        setLeaderboard(sampleData);
      }
      setIsLoading(false);
    };

    loadLeaderboard();
  }, []);

  const getPosition = (score: number) => {
    const sorted = [...leaderboard].sort((a, b) => b.score - a.score);
    return sorted.findIndex(entry => entry.score === score) + 1;
  };

  const getMedal = (position: number) => {
    switch (position) {
      case 1: return "🥇";
      case 2: return "🥈";
      case 3: return "🥉";
      default: return "🏆";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-white border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/5 text-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            🏆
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
          <h1 className="text-4xl font-bold text-white mb-2">Player Profile</h1>
          <p className="text-blue-200 text-lg">Your stats and leaderboard</p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/game")}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Back to Game
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/")}
            className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Disconnect Wallet
          </motion.button>
        </motion.div>

        {/* User Stats */}
        {userStats && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">🏆</div>
                  <div className="text-white font-bold text-2xl">{userStats.score}</div>
                  <div className="text-blue-200">Total Score</div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">🎮</div>
                  <div className="text-white font-bold text-2xl">{userStats.gamesPlayed}</div>
                  <div className="text-blue-200">Games Played</div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">📊</div>
                  <div className="text-white font-bold text-2xl">{userStats.winRate}%</div>
                  <div className="text-blue-200">Win Rate</div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">{getMedal(getPosition(userStats.score))}</div>
                  <div className="text-white font-bold text-2xl">#{getPosition(userStats.score)}</div>
                  <div className="text-blue-200">Rank</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white text-center mb-8">🏆 Leaderboard</h2>
            
            <div className="space-y-4">
              {leaderboard
                .sort((a, b) => b.score - a.score)
                .map((entry, index) => (
                  <motion.div
                    key={entry.address}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      entry.address === "Current User"
                        ? "bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-purple-400"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">
                        {index < 3 ? ["🥇", "🥈", "🥉"][index] : `#${index + 1}`}
                      </div>
                      <div>
                        <div className="text-white font-semibold">
                          {entry.address === "Current User" ? "You" : entry.address}
                        </div>
                        <div className="text-blue-200 text-sm">
                          {entry.gamesPlayed} games • {entry.winRate}% win rate
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold text-xl">{entry.score}</div>
                      <div className="text-blue-200 text-sm">points</div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        </motion.div>

        {/* Achievement Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
            <h3 className="text-2xl font-bold text-white text-center mb-6">🏅 Achievements</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: "🎯", title: "First Win", unlocked: true },
                { icon: "🔥", title: "Win Streak", unlocked: userStats && userStats.score >= 5 },
                { icon: "💎", title: "Diamond Player", unlocked: userStats && userStats.score >= 20 },
                { icon: "👑", title: "Champion", unlocked: userStats && getPosition(userStats.score) === 1 }
              ].map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className={`text-center p-4 rounded-xl border-2 ${
                    achievement.unlocked
                      ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-400"
                      : "bg-white/5 border-white/10 opacity-50"
                  }`}
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <div className={`font-semibold ${achievement.unlocked ? "text-white" : "text-gray-400"}`}>
                    {achievement.title}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage; 