import { motion } from 'framer-motion';

export default function GameOver({ score, highScore, onRestart, onMenu }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 flex items-center justify-center bg-slate-950/95 backdrop-blur-md rounded-2xl"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 12 }}
        >
          <h2 className="text-6xl font-black bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent mb-4">
            MISSION FAILED
          </h2>
          <p className="text-2xl text-white mb-2">Final Score</p>
          <motion.p
            initial={{ scale: 1.5 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-7xl font-black text-cyan-400 mb-8"
          >
            {score}
          </motion.p>
          {score === highScore && score > 0 && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-yellow-400 mb-6 text-xl"
            >
              🏆 NEW HIGH SCORE! 🏆
            </motion.div>
          )}
          <div className="flex gap-4 justify-center">
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRestart}
              className="px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold rounded-xl shadow-lg"
            >
              TRY AGAIN
            </motion.button>
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onMenu}
              className="px-10 py-4 bg-slate-800 text-cyan-300 text-xl font-bold rounded-xl shadow-lg border border-cyan-500/30"
            >
              MENU
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
