import { motion } from 'framer-motion';

export default function DifficultySelection({ difficulties, selectedDifficulty, setSelectedDifficulty, onNext, onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-slate-950/95 backdrop-blur-md rounded-2xl p-8 overflow-auto"
    >
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="text-cyan-400 hover:text-cyan-300"
        >
          ← BACK
        </button>
        <div className="text-sm text-cyan-400/60">STEP 2/3</div>
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          SELECT DIFFICULTY
        </h2>
        <div className="w-20"></div>
      </div>
      
      <div className="grid grid-cols-2 gap-6 mb-8">
        {difficulties.map((diff, idx) => (
          <motion.button
            key={diff.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedDifficulty(diff)}
            className={`p-6 rounded-xl border-2 transition-all ${
              selectedDifficulty.id === diff.id
                ? 'bg-slate-800 shadow-lg'
                : 'bg-slate-900/50 hover:bg-slate-800/50'
            }`}
            style={{
              borderColor: selectedDifficulty.id === diff.id ? diff.color : 'rgba(148, 163, 184, 0.2)',
              boxShadow: selectedDifficulty.id === diff.id ? `0 0 30px ${diff.color}40` : 'none'
            }}
          >
            <div className="text-4xl mb-2">{diff.icon}</div>
            <div className="text-xl font-bold text-white mb-1">{diff.name}</div>
            <div className="text-sm text-cyan-300/60 mb-3">{diff.description}</div>
            <div className="flex justify-between text-xs text-cyan-300/80">
              <span>Speed: {diff.speedMod}x</span>
              <span>Spawn: {diff.spawnRate}</span>
            </div>
          </motion.button>
        ))}
      </div>
      
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold rounded-xl shadow-lg"
      >
        NEXT: SELECT LAYOUT →
      </motion.button>
    </motion.div>
  );
}
