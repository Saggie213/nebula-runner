# 📁 Project Structure

```
nebula-runner-vite/
│
├── 📄 index.html                 # Main HTML entry point
├── 📄 package.json              # Dependencies and scripts
├── 📄 vite.config.js            # Vite configuration
├── 📄 tailwind.config.js        # Tailwind CSS configuration
├── 📄 postcss.config.js         # PostCSS configuration
├── 📄 .gitignore                # Git ignore rules
├── 📄 README.md                 # Full project documentation
├── 📄 QUICKSTART.md             # Quick start guide
│
└── 📁 src/
    ├── 📄 main.jsx              # React app entry point
    ├── 📄 App.jsx               # Root App component
    ├── 📄 App.css               # App-specific styles
    ├── 📄 index.css             # Global styles with Tailwind
    │
    ├── 📁 components/
    │   ├── 📄 NebulaRunner.jsx  # Main game component
    │   │
    │   ├── 📁 menus/
    │   │   ├── 📄 ShipSelection.jsx        # Ship selection menu
    │   │   ├── 📄 DifficultySelection.jsx  # Difficulty selection menu
    │   │   └── 📄 LayoutSelection.jsx      # Layout selection menu
    │   │
    │   └── 📁 overlays/
    │       ├── 📄 GameOver.jsx   # Game over screen
    │       └── 📄 Settings.jsx   # Settings overlay
    │
    ├── 📁 constants/
    │   └── 📄 gameConstants.js   # Game configuration (ships, difficulties, etc.)
    │
    └── 📁 utils/
        ├── 📄 audioUtils.js      # Music generation utilities
        ├── 📄 gameUtils.js       # Game logic utilities
        └── 📄 renderUtils.js     # Canvas rendering utilities
```

## 📋 File Descriptions

### Root Files
- **index.html**: HTML template with root div for React
- **package.json**: Project dependencies and npm scripts
- **vite.config.js**: Vite bundler configuration
- **tailwind.config.js**: Tailwind CSS customization
- **postcss.config.js**: PostCSS plugins configuration

### Source Files (src/)
- **main.jsx**: React application entry point
- **App.jsx**: Root component that renders NebulaRunner
- **index.css**: Global styles and Tailwind directives

### Components
- **NebulaRunner.jsx**: Main game component containing all game logic
- **menus/**: Step-by-step menu components for game setup
- **overlays/**: UI overlays (game over, settings)

### Constants
- **gameConstants.js**: All game configuration data (ships, difficulties, layouts, power-ups)

### Utilities
- **audioUtils.js**: Web Audio API music generation
- **gameUtils.js**: Game mechanics (collisions, asteroids, power-ups)
- **renderUtils.js**: Canvas 2D rendering functions

## 🎯 Key Features by File

### NebulaRunner.jsx
- Game state management
- Canvas rendering loop
- Keyboard input handling
- Collision detection
- Score tracking
- Power-up activation

### renderUtils.js
- Background rendering
- Player ship drawing
- Asteroid rendering
- Particle effects
- Power-up visualization

### gameUtils.js
- Asteroid spawning patterns
- Collision detection
- Explosion effects
- Star field generation
- Power-up creation

### audioUtils.js
- Ambient music synthesis
- Pentatonic melody generation
- Audio context management

## 🚀 Getting Started

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Build for production: `npm run build`

See QUICKSTART.md for detailed instructions!
