export const createExplosion = (x, y, color = null) => {
  const particles = [];
  for (let i = 0; i < 30; i++) {
    const angle = (Math.PI * 2 * i) / 30;
    const speed = Math.random() * 4 + 2;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      size: Math.random() * 4 + 2,
      color: color || ['#ff6b35', '#f7931e', '#fdc830', '#00d4ff', '#0099ff'][Math.floor(Math.random() * 5)]
    });
  }
  return particles;
};

export const checkCollision = (x1, y1, s1, x2, y2, s2) => {
  const dx = x1 - x2;
  const dy = y1 - y2;
  return Math.sqrt(dx * dx + dy * dy) < (s1 + s2) / 2;
};

export const createAsteroidByLayout = (layout, frame, score, selectedDifficulty, gameRef) => {
  const size = Math.random() * 30 + 25;
  const baseSpeed = (3 + Math.random() * 2 + Math.floor(score / 300)) * selectedDifficulty.speedMod;
  
  let asteroid = {
    x: 0,
    y: -size,
    size,
    speed: baseSpeed,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.08,
    vertices: Array.from({ length: 8 }, () => 0.7 + Math.random() * 0.4)
  };

  switch (layout.pattern) {
    case 'lanes':
      const lane = gameRef.current.lanePositions[Math.floor(Math.random() * gameRef.current.lanePositions.length)];
      asteroid.x = lane - size / 2;
      break;
      
    case 'spiral':
      gameRef.current.spiralAngle += 0.3;
      const radius = 200;
      const centerX = 400;
      asteroid.x = centerX + Math.cos(gameRef.current.spiralAngle) * radius - size / 2;
      asteroid.spiralSpeed = 2;
      break;
      
    case 'waves':
      gameRef.current.wavePhase += 0.1;
      asteroid.x = Math.random() * (800 - size);
      asteroid.waveAmplitude = 100;
      asteroid.waveFrequency = 0.05;
      asteroid.waveOffset = frame;
      break;
      
    case 'chaos':
      asteroid.x = Math.random() * (800 - size);
      asteroid.speed = baseSpeed * (0.8 + Math.random() * 0.8);
      asteroid.size = Math.random() * 20 + 15;
      break;
      
    default:
      asteroid.x = Math.random() * (800 - size);
      break;
  }
  
  return asteroid;
};

export const createPowerUp = (POWER_UPS) => {
  const types = Object.keys(POWER_UPS);
  const type = types[Math.floor(Math.random() * types.length)];
  return {
    x: Math.random() * 750 + 25,
    y: -30,
    type,
    speed: 2,
    size: 25,
    rotation: 0
  };
};

export const initializeStars = () => {
  const stars = [];
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: Math.random() * 800,
      y: Math.random() * 600,
      size: Math.random() * 2.5,
      speed: Math.random() * 0.8 + 0.3,
      opacity: Math.random() * 0.6 + 0.3
    });
  }
  return stars;
};
