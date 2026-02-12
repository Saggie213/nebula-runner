export const SHIPS = [
  {
    id: 'fighter',
    name: 'Star Fighter',
    color: '#00d4ff',
    speed: 7,
    size: 35,
    description: 'Balanced and agile'
  },
  {
    id: 'cruiser',
    name: 'Heavy Cruiser',
    color: '#ff6b35',
    speed: 5,
    size: 42,
    description: 'Slow but powerful'
  },
  {
    id: 'scout',
    name: 'Scout Ship',
    color: '#00ff88',
    speed: 9,
    size: 28,
    description: 'Fast and nimble'
  },
  {
    id: 'stealth',
    name: 'Stealth Bomber',
    color: '#b388ff',
    speed: 6,
    size: 38,
    description: 'Mysterious and deadly'
  }
];

export const DIFFICULTIES = [
  {
    id: 'easy',
    name: 'Cadet',
    color: '#4ade80',
    description: 'Relaxed pace, fewer asteroids',
    speedMod: 0.7,
    spawnRate: 70,
    icon: '🌟'
  },
  {
    id: 'normal',
    name: 'Pilot',
    color: '#60a5fa',
    description: 'Standard challenge',
    speedMod: 1,
    spawnRate: 50,
    icon: '⭐'
  },
  {
    id: 'hard',
    name: 'Veteran',
    color: '#f59e0b',
    description: 'Fast and intense',
    speedMod: 1.3,
    spawnRate: 35,
    icon: '🔥'
  },
  {
    id: 'extreme',
    name: 'Legend',
    color: '#ef4444',
    description: 'Maximum chaos',
    speedMod: 1.6,
    spawnRate: 25,
    icon: '💀'
  }
];

export const LAYOUTS = [
  {
    id: 'classic',
    name: 'Asteroid Field',
    color: '#818cf8',
    description: 'Classic dodging gameplay',
    icon: '🌑',
    pattern: 'random'
  },
  {
    id: 'lanes',
    name: 'Nebula Lanes',
    color: '#06b6d4',
    description: 'Asteroids in vertical lanes',
    icon: '🛤️',
    pattern: 'lanes'
  },
  {
    id: 'spiral',
    name: 'Spiral Storm',
    color: '#8b5cf6',
    description: 'Rotating spiral patterns',
    icon: '🌀',
    pattern: 'spiral'
  },
  {
    id: 'waves',
    name: 'Cosmic Waves',
    color: '#ec4899',
    description: 'Wave-based challenges',
    icon: '〰️',
    pattern: 'waves'
  },
  {
    id: 'chaos',
    name: 'Chaos Sector',
    color: '#f97316',
    description: 'Unpredictable madness',
    icon: '⚡',
    pattern: 'chaos'
  }
];

export const POWER_UPS = {
  shield: { color: '#4dd0e1', label: '🛡️', name: 'Shield' },
  speed: { color: '#ffd700', label: '⚡', name: 'Speed Boost' },
  slow: { color: '#9c27b0', label: '⏱️', name: 'Slow Motion' },
  clear: { color: '#ff6b6b', label: '💥', name: 'Clear Screen' }
};
