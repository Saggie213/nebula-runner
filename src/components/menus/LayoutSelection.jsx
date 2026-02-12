import { motion } from 'framer-motion';

export default function LayoutSelection({ 
  layouts, 
  selectedLayout, 
  setSelectedLayout, 
  selectedShip,
  selectedDifficulty,
  onStart, 
  onBack 
}) {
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
        <div className="text-sm text-cyan-400/60">STEP 3/3</div>
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          SELECT LAYOUT
        </h2>
        <div className="w-20"></div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-8">
        {layouts.map((layout, idx) => (
          <motion.button
            key={layout.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.08 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedLayout(layout)}
            className={`p-5 rounded-xl border-2 transition-all ${
              selectedLayout.id === layout.id
                ? 'bg-slate-800 shadow-lg'
                : 'bg-slate-900/50 hover:bg-slate-800/50'
            }`}
            style={{
              borderColor: selectedLayout.id === layout.id ? layout.color : 'rgba(148, 163, 184, 0.2)',
              boxShadow: selectedLayout.id === layout.id ? `0 0 30px ${layout.color}40` : 'none'
            }}
          >
            <div className="text-3xl mb-2">{layout.icon}</div>
            <div className="text-lg font-bold text-white mb-1">{layout.name}</div>
            <div className="text-xs text-cyan-300/60">{layout.description}</div>
          </motion.button>
        ))}
      </div>
      
      <div className="bg-slate-800/30 p-4 rounded-lg mb-6">
        <h3 className="text-cyan-300 font-bold mb-2 text-sm">YOUR LOADOUT</h3>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div>
            <div className="text-cyan-400/60 mb-1">Ship</div>
            <div className="text-white font-bold">{selectedShip.name}</div>
          </div>
          <div>
            <div className="text-cyan-400/60 mb-1">Difficulty</div>
            <div className="text-white font-bold">{selectedDifficulty.icon} {selectedDifficulty.name}</div>
          </div>
          <div>
            <div className="text-cyan-400/60 mb-1">Layout</div>
            <div className="text-white font-bold">{selectedLayout.icon} {selectedLayout.name}</div>
          </div>
        </div>
      </div>
      
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="w-full px-8 py-4 bg-gradient-to-r from-green-600 to-cyan-600 text-white text-xl font-bold rounded-xl shadow-lg"
      >
        🚀 LAUNCH MISSION
      </motion.button>
    </motion.div>
  );
}
