import { motion, AnimatePresence } from 'framer-motion';

export default function Settings({ 
  showSettings, 
  setShowSettings, 
  musicEnabled, 
  setMusicEnabled, 
  musicVolume, 
  setMusicVolume,
  POWER_UPS,
  LAYOUTS 
}) {
  return (
    <AnimatePresence>
      {showSettings && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-950/95 backdrop-blur-md rounded-2xl p-8 z-50"
        >
          <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            SETTINGS
          </h2>
          
          <div className="space-y-6 mb-8">
            {/* Music Toggle */}
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
              <span className="text-cyan-300 text-lg">Ambient Music</span>
              <button
                onClick={() => setMusicEnabled(!musicEnabled)}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${
                  musicEnabled
                    ? 'bg-cyan-500 text-slate-900'
                    : 'bg-slate-700 text-cyan-300'
                }`}
              >
                {musicEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Music Volume */}
            {musicEnabled && (
              <div>
                <label className="block text-cyan-300 mb-3 text-lg">
                  Music Volume: <span className="text-white font-bold">{Math.round(musicVolume * 100)}%</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={musicVolume}
                  onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
            )}

            {/* Power-ups Info */}
            <div className="bg-slate-800/30 p-4 rounded-lg">
              <h3 className="text-cyan-300 font-bold mb-3">POWER-UPS</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {Object.entries(POWER_UPS).map(([key, pu]) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="text-xl">{pu.label}</span>
                    <span className="text-cyan-300/80">{pu.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Layout Info */}
            <div className="bg-slate-800/30 p-4 rounded-lg">
              <h3 className="text-cyan-300 font-bold mb-3">LAYOUTS</h3>
              <div className="space-y-2 text-xs">
                {LAYOUTS.map(layout => (
                  <div key={layout.id} className="flex items-center gap-2">
                    <span className="text-lg">{layout.icon}</span>
                    <span className="text-white font-bold">{layout.name}:</span>
                    <span className="text-cyan-300/60">{layout.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSettings(false)}
            className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold rounded-xl shadow-lg"
          >
            CLOSE
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
