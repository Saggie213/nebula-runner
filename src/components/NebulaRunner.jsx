import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SHIPS, DIFFICULTIES, LAYOUTS, POWER_UPS } from '../constants/gameConstants';
import { createSoothingMusic } from '../utils/audioUtils';
import { 
  createExplosion, 
  checkCollision, 
  createAsteroidByLayout, 
  createPowerUp,
  initializeStars 
} from '../utils/gameUtils';
import {
  drawBackground,
  drawStars,
  drawPlayer,
  drawShield,
  drawAsteroid,
  drawPowerUp,
  drawParticles,
  drawBoostParticles
} from '../utils/renderUtils';
import ShipSelection from './menus/ShipSelection';
import DifficultySelection from './menus/DifficultySelection';
import LayoutSelection from './menus/LayoutSelection';
import GameOver from './overlays/GameOver';
import Settings from './overlays/Settings';

export default function NebulaRunner() {
  const canvasRef = useRef(null);
  const audioContextRef = useRef(null);
  const musicNodesRef = useRef(null);
  
  const [gameState, setGameState] = useState('menu'); 
  const [menuStep, setMenuStep] = useState(1);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    if (typeof window !== 'undefined') {
      return parseInt(localStorage.getItem('nebulaHighScore') || '0');
    }
    return 0;
  });
  
  const [selectedShip, setSelectedShip] = useState(SHIPS[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState(DIFFICULTIES[1]);
  const [selectedLayout, setSelectedLayout] = useState(LAYOUTS[0]);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [musicVolume, setMusicVolume] = useState(0.3);
  const [activePowerUp, setActivePowerUp] = useState(null);
  const [powerUpTimer, setPowerUpTimer] = useState(0);
  const [hasShield, setHasShield] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const gameRef = useRef({
    player: { x: 400, y: 500, size: 35, speed: 7 },
    asteroids: [],
    powerUps: [],
    particles: [],
    stars: [],
    boostParticles: [],
    keys: { up: false, down: false, left: false, right: false, boost: false },
    frame: 0,
    animationId: null,
    boostEnergy: 100,
    maxBoostEnergy: 100,
    spiralAngle: 0,
    wavePhase: 0,
    lanePositions: [100, 250, 400, 550, 700]
  });

  // Music management
  useEffect(() => {
    if (musicEnabled && gameState === 'playing') {
      if (audioContextRef.current) {
        audioContextRef.current.resume();
      }
      musicNodesRef.current = createSoothingMusic(musicVolume);
    }

    return () => {
      if (musicNodesRef.current) {
        try {
          musicNodesRef.current.bass.stop();
          musicNodesRef.current.pad1.stop();
          musicNodesRef.current.pad2.stop();
          musicNodesRef.current.melody.stop();
          musicNodesRef.current.lfo.stop();
          clearInterval(musicNodesRef.current.melodyInterval);
        } catch (e) {}
        musicNodesRef.current = null;
      }
    };
  }, [musicEnabled, gameState, musicVolume]);

  // Update music volume
  useEffect(() => {
    if (musicNodesRef.current && musicNodesRef.current.masterGain) {
      musicNodesRef.current.masterGain.gain.setValueAtTime(
        musicVolume, 
        musicNodesRef.current.audioContext.currentTime
      );
    }
  }, [musicVolume]);

  // Initialize stars
  useEffect(() => {
    gameRef.current.stars = initializeStars();
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      e.preventDefault();
      
      if (key === 'arrowup' || key === 'w') gameRef.current.keys.up = true;
      if (key === 'arrowdown' || key === 's') gameRef.current.keys.down = true;
      if (key === 'arrowleft' || key === 'a') gameRef.current.keys.left = true;
      if (key === 'arrowright' || key === 'd') gameRef.current.keys.right = true;
      if (key === 'shift' || key === ' ') gameRef.current.keys.boost = true;
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      
      if (key === 'arrowup' || key === 'w') gameRef.current.keys.up = false;
      if (key === 'arrowdown' || key === 's') gameRef.current.keys.down = false;
      if (key === 'arrowleft' || key === 'a') gameRef.current.keys.left = false;
      if (key === 'arrowright' || key === 'd') gameRef.current.keys.right = false;
      if (key === 'shift' || key === ' ') gameRef.current.keys.boost = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const activatePowerUp = useCallback((type) => {
    setActivePowerUp(type);
    setPowerUpTimer(300);

    const game = gameRef.current;

    if (type === 'shield') {
      setHasShield(true);
    } else if (type === 'speed') {
      game.player.speed *= 1.5;
    } else if (type === 'clear') {
      game.asteroids.forEach(ast => {
        game.particles.push(...createExplosion(ast.x + ast.size/2, ast.y + ast.size/2, '#ff6b6b'));
      });
      game.asteroids = [];
      setScore(s => s + 50);
    }
  }, []);

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const game = gameRef.current;

    // Draw background and stars
    drawBackground(ctx);
    drawStars(ctx, game.stars);

    // Update boost energy
    if (game.keys.boost && game.boostEnergy > 0) {
      game.boostEnergy = Math.max(0, game.boostEnergy - 2);
    } else {
      game.boostEnergy = Math.min(game.maxBoostEnergy, game.boostEnergy + 0.5);
    }

    // Update player
    const { player, keys } = game;
    const speedMultiplier = (keys.boost && game.boostEnergy > 0) ? 2 : 1;
    const currentSpeed = player.speed * speedMultiplier;

    if (keys.left) player.x -= currentSpeed;
    if (keys.right) player.x += currentSpeed;
    if (keys.up) player.y -= currentSpeed;
    if (keys.down) player.y += currentSpeed;

    player.x = Math.max(30, Math.min(770, player.x));
    player.y = Math.max(30, Math.min(570, player.y));

    // Boost particles
    if (keys.boost && game.boostEnergy > 0) {
      for (let i = 0; i < 3; i++) {
        game.boostParticles.push({
          x: player.x + (Math.random() - 0.5) * 20,
          y: player.y + 15,
          vx: (Math.random() - 0.5) * 2,
          vy: Math.random() * 3 + 2,
          life: 1,
          size: Math.random() * 4 + 2,
          color: selectedShip.color
        });
      }
    }

    // Draw boost particles
    drawBoostParticles(ctx, game.boostParticles);

    // Draw shield
    if (hasShield) {
      drawShield(ctx, player, POWER_UPS);
    }

    // Draw player
    if (game.frame % 2 === 0) {
      drawPlayer(ctx, player, selectedShip, keys, game.boostEnergy);
    } else {
      drawPlayer(ctx, player, selectedShip, keys, game.boostEnergy);
    }

    // Spawn asteroids
    if (game.frame % selectedDifficulty.spawnRate === 0) {
      const numToSpawn = selectedLayout.pattern === 'chaos' ? 2 : 1;
      for (let i = 0; i < numToSpawn; i++) {
        game.asteroids.push(createAsteroidByLayout(selectedLayout, game.frame, score, selectedDifficulty, gameRef));
      }
    }

    // Spawn power-ups
    if (game.frame % 300 === 0 && Math.random() > 0.5) {
      game.powerUps.push(createPowerUp(POWER_UPS));
    }

    const asteroidSpeedMod = activePowerUp === 'slow' ? 0.3 : 1;

    // Update asteroids
    for (let i = game.asteroids.length - 1; i >= 0; i--) {
      const ast = game.asteroids[i];
      
      // Layout-specific movement
      if (selectedLayout.pattern === 'spiral' && ast.spiralSpeed) {
        ast.y += ast.speed * asteroidSpeedMod;
        ast.x += Math.sin(ast.y * 0.02) * ast.spiralSpeed;
      } else if (selectedLayout.pattern === 'waves' && ast.waveAmplitude) {
        ast.y += ast.speed * asteroidSpeedMod;
        ast.x += Math.sin((ast.y + ast.waveOffset) * ast.waveFrequency) * ast.waveAmplitude * 0.02;
      } else {
        ast.y += ast.speed * asteroidSpeedMod;
      }
      
      ast.rotation += ast.rotSpeed;

      // Collision check
      if (checkCollision(player.x, player.y, player.size, ast.x + ast.size/2, ast.y + ast.size/2, ast.size)) {
        if (hasShield) {
          setHasShield(false);
          game.particles.push(...createExplosion(ast.x + ast.size/2, ast.y + ast.size/2, POWER_UPS.shield.color));
          game.asteroids.splice(i, 1);
          continue;
        } else {
          game.particles.push(...createExplosion(player.x, player.y));
          setGameState('gameOver');
          return;
        }
      }

      if (ast.y > 650) {
        game.asteroids.splice(i, 1);
        setScore(s => s + 10);
        continue;
      }

      drawAsteroid(ctx, ast);
    }

    // Update power-ups
    for (let i = game.powerUps.length - 1; i >= 0; i--) {
      const pu = game.powerUps[i];
      pu.y += pu.speed;
      pu.rotation += 0.05;

      if (checkCollision(player.x, player.y, player.size, pu.x, pu.y, pu.size)) {
        activatePowerUp(pu.type);
        game.powerUps.splice(i, 1);
        continue;
      }

      if (pu.y > 650) {
        game.powerUps.splice(i, 1);
        continue;
      }

      drawPowerUp(ctx, pu, POWER_UPS);
    }

    // Draw particles
    drawParticles(ctx, game.particles);

    // Update power-up timer
    if (powerUpTimer > 0) {
      setPowerUpTimer(t => t - 1);
      if (powerUpTimer === 1) {
        setActivePowerUp(null);
        if (activePowerUp === 'shield') {
          setHasShield(false);
        } else if (activePowerUp === 'speed') {
          game.player.speed = selectedShip.speed;
        }
      }
    }

    game.frame++;
    game.animationId = requestAnimationFrame(gameLoop);
  }, [selectedShip, selectedDifficulty, selectedLayout, activePowerUp, powerUpTimer, hasShield, score, activatePowerUp]);

  const startGame = useCallback(() => {
    const game = gameRef.current;
    game.player = { 
      x: 400, 
      y: 500, 
      size: selectedShip.size, 
      speed: selectedShip.speed 
    };
    game.asteroids = [];
    game.powerUps = [];
    game.particles = [];
    game.boostParticles = [];
    game.frame = 0;
    game.boostEnergy = 100;
    game.spiralAngle = 0;
    game.wavePhase = 0;
    game.keys = { up: false, down: false, left: false, right: false, boost: false };
    
    setScore(0);
    setActivePowerUp(null);
    setPowerUpTimer(0);
    setHasShield(false);
    setGameState('playing');
    gameLoop();
  }, [gameLoop, selectedShip]);

  useEffect(() => {
    if (gameState === 'playing') {
      gameLoop();
    }
    
    return () => {
      if (gameRef.current.animationId) {
        cancelAnimationFrame(gameRef.current.animationId);
      }
    };
  }, [gameState, gameLoop]);

  useEffect(() => {
    if (gameState === 'gameOver' && score > highScore) {
      setHighScore(score);
      if (typeof window !== 'undefined') {
        localStorage.setItem('nebulaHighScore', score.toString());
      }
    }
  }, [gameState, score, highScore]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-8 font-mono">
      <div className="relative">
        {/* Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-6"
        >
          <h1 className="text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-2 tracking-tight">
            NEBULA RUNNER
          </h1>
          <p className="text-cyan-300/60 text-xs tracking-widest uppercase">
            Navigate Through The Cosmic Storm
          </p>
        </motion.div>

        {/* Stats & Controls Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-between items-center mb-4 gap-6"
        >
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-cyan-400/50 text-xs uppercase tracking-wider mb-1">Score</div>
              <motion.div
                key={score}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className="text-3xl font-bold text-white"
              >
                {score}
              </motion.div>
            </div>
            <div className="text-center">
              <div className="text-purple-400/50 text-xs uppercase tracking-wider mb-1">Best</div>
              <div className="text-3xl font-bold text-white">{highScore}</div>
            </div>
          </div>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 text-cyan-300 rounded-lg border border-cyan-500/20 transition-all"
          >
            ⚙️ Settings
          </button>
        </motion.div>

        {/* Active Power-Up & Layout Info */}
        <div className="flex justify-center gap-4 mb-2">
          <AnimatePresence>
            {activePowerUp && (
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="inline-block px-4 py-2 bg-slate-800/80 rounded-lg border-2" 
                style={{ borderColor: POWER_UPS[activePowerUp].color }}
              >
                <span className="text-xl mr-2">{POWER_UPS[activePowerUp].label}</span>
                <span className="text-white font-bold">{POWER_UPS[activePowerUp].name}</span>
                <span className="text-cyan-300 ml-2 text-sm">
                  {Math.ceil(powerUpTimer / 60)}s
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          
          {gameState === 'playing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-block px-4 py-2 bg-slate-800/80 rounded-lg border border-cyan-500/20"
            >
              <span className="text-lg mr-2">{selectedLayout.icon}</span>
              <span className="text-white font-bold text-sm">{selectedLayout.name}</span>
              <span className="text-cyan-300/60 ml-2 text-xs">• {selectedDifficulty.icon} {selectedDifficulty.name}</span>
            </motion.div>
          )}
        </div>

        {/* Canvas Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-2xl blur-lg opacity-30"></div>
          <div className="relative bg-slate-950/80 backdrop-blur-sm rounded-2xl p-1 shadow-2xl border border-cyan-500/20">
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="rounded-xl"
            />
            
            {/* Boost Energy Bar */}
            {gameState === 'playing' && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-64">
                <div className="text-xs text-cyan-300/60 mb-1 text-center">
                  BOOST ENERGY (SHIFT/SPACE)
                </div>
                <div className="h-3 bg-slate-900/80 rounded-full overflow-hidden border border-cyan-500/30">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    style={{ width: `${(gameRef.current.boostEnergy / gameRef.current.maxBoostEnergy) * 100}%` }}
                    animate={{ opacity: gameRef.current.boostEnergy > 0 ? 1 : 0.3 }}
                  />
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-4 text-cyan-300/40 text-xs"
        >
          <kbd className="px-2 py-1 bg-slate-800/50 rounded border border-cyan-500/20 mx-1">↑↓←→</kbd>
          <span className="mx-1">or</span>
          <kbd className="px-2 py-1 bg-slate-800/50 rounded border border-cyan-500/20 mx-1">WASD</kbd>
          <span className="mx-2">•</span>
          <kbd className="px-2 py-1 bg-slate-800/50 rounded border border-cyan-500/20 mx-1">SHIFT/SPACE</kbd>
          <span className="mx-1">Boost</span>
        </motion.div>

        {/* Menu System */}
        <AnimatePresence>
          {gameState === 'menu' && menuStep === 1 && (
            <ShipSelection
              ships={SHIPS}
              selectedShip={selectedShip}
              setSelectedShip={setSelectedShip}
              onNext={() => setMenuStep(2)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {gameState === 'menu' && menuStep === 2 && (
            <DifficultySelection
              difficulties={DIFFICULTIES}
              selectedDifficulty={selectedDifficulty}
              setSelectedDifficulty={setSelectedDifficulty}
              onNext={() => setMenuStep(3)}
              onBack={() => setMenuStep(1)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {gameState === 'menu' && menuStep === 3 && (
            <LayoutSelection
              layouts={LAYOUTS}
              selectedLayout={selectedLayout}
              setSelectedLayout={setSelectedLayout}
              selectedShip={selectedShip}
              selectedDifficulty={selectedDifficulty}
              onStart={startGame}
              onBack={() => setMenuStep(2)}
            />
          )}
        </AnimatePresence>

        {/* Settings Overlay */}
        <Settings
          showSettings={showSettings}
          setShowSettings={setShowSettings}
          musicEnabled={musicEnabled}
          setMusicEnabled={setMusicEnabled}
          musicVolume={musicVolume}
          setMusicVolume={setMusicVolume}
          POWER_UPS={POWER_UPS}
          LAYOUTS={LAYOUTS}
        />

        {/* Game Over Overlay */}
        <AnimatePresence>
          {gameState === 'gameOver' && (
            <GameOver
              score={score}
              highScore={highScore}
              onRestart={startGame}
              onMenu={() => {
                setGameState('menu');
                setMenuStep(1);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
