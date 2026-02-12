# 🚀 Nebula Runner

A thrilling space shooter game built with React, Vite, and Framer Motion. Navigate through cosmic storms, dodge asteroids, and collect power-ups in this retro-inspired arcade experience!

## ✨ Features

- **4 Unique Ships**: Each with different speed and size characteristics
- **4 Difficulty Levels**: From Cadet to Legend
- **5 Gameplay Layouts**: Including Spiral Storm, Cosmic Waves, and Chaos Sector
- **Power-ups**: Shield, Speed Boost, Slow Motion, and Screen Clear
- **Ambient Music**: Soothing procedurally generated soundtrack
- **Smooth Animations**: Built with Framer Motion
- **Canvas-based Rendering**: Optimized 2D graphics
- **Local High Score**: Track your best runs

## 🎮 Controls

- **Arrow Keys** or **WASD**: Move your ship
- **Shift** or **Space**: Activate boost (consumes energy)

## 🛠️ Installation

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser** to the URL shown in the terminal (usually `http://localhost:5173`)

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy!

## 🎯 How to Play

1. **Select Your Ship**: Choose from 4 different spacecraft, each with unique stats
2. **Choose Difficulty**: Pick your challenge level (affects asteroid speed and spawn rate)
3. **Select Layout**: Each layout offers a different asteroid pattern
4. **Launch Mission**: Start dodging asteroids and collecting power-ups!

### Power-ups

- 🛡️ **Shield**: Protects you from one hit
- ⚡ **Speed Boost**: Temporarily increases your ship speed
- ⏱️ **Slow Motion**: Slows down all asteroids
- 💥 **Clear Screen**: Destroys all asteroids on screen

## 🏗️ Project Structure

```
nebula-runner-vite/
├── src/
│   ├── components/
│   │   ├── menus/
│   │   │   ├── ShipSelection.jsx
│   │   │   ├── DifficultySelection.jsx
│   │   │   └── LayoutSelection.jsx
│   │   ├── overlays/
│   │   │   ├── GameOver.jsx
│   │   │   └── Settings.jsx
│   │   └── NebulaRunner.jsx
│   ├── constants/
│   │   └── gameConstants.js
│   ├── utils/
│   │   ├── audioUtils.js
│   │   ├── gameUtils.js
│   │   └── renderUtils.js
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── App.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Framer Motion**: Smooth animations
- **Tailwind CSS**: Utility-first styling
- **Canvas API**: 2D game rendering
- **Web Audio API**: Procedural music generation

## 📝 License

This project is open source and available under the MIT License.

## 🎮 Tips for High Scores

- Use boost strategically - your energy is limited!
- Different ships excel in different layouts
- Power-ups can save your life - prioritize them!
- Higher difficulties offer more challenging gameplay but test your skills
- The spiral and wave patterns require different strategies than classic mode

Enjoy playing Nebula Runner! 🌌
