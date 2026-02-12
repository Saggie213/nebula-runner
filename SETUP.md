# 🎮 Nebula Runner - Complete Setup Instructions

## What You Have

A fully structured Vite + React game project with:
- ✅ 25 files organized into proper folders
- ✅ Complete game logic separated into utilities
- ✅ Modular UI components
- ✅ Tailwind CSS for styling
- ✅ Framer Motion for animations
- ✅ Web Audio API for music
- ✅ All dependencies configured

## 🚀 Step-by-Step Setup

### Step 1: Open Terminal/Command Prompt

Navigate to where you want the project:
```bash
cd /path/to/your/projects
```

### Step 2: You Already Have the Project!

The `nebula-runner-vite` folder contains everything you need.

### Step 3: Install Dependencies

```bash
cd nebula-runner-vite
npm install
```

This will install:
- React 18.3.1
- Vite 5.4.1
- Framer Motion 11.0.8
- Tailwind CSS 3.4.4
- All other dependencies

**Installation takes 2-3 minutes** depending on your internet speed.

### Step 4: Start the Development Server

```bash
npm run dev
```

You'll see output like:
```
  VITE v5.4.1  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Open Your Browser

Click the link or go to: **http://localhost:5173**

🎉 **The game should now be running!**

## 🎯 What You'll See

1. **Title Screen**: "NEBULA RUNNER"
2. **Menu Step 1**: Select your ship (4 options)
3. **Menu Step 2**: Select difficulty (4 levels)
4. **Menu Step 3**: Select layout (5 patterns)
5. **Launch Mission**: Start playing!

## 🎮 How to Play

- **Move**: Arrow keys or WASD
- **Boost**: Shift or Space (limited energy)
- **Avoid**: Gray asteroids
- **Collect**: Glowing power-ups
- **Survive**: As long as possible!

## 📁 Project Structure

```
nebula-runner-vite/
├── src/
│   ├── components/          # React components
│   │   ├── menus/          # Menu screens
│   │   ├── overlays/       # Game UI overlays
│   │   └── NebulaRunner.jsx # Main game
│   ├── constants/          # Game configuration
│   ├── utils/              # Helper functions
│   ├── App.jsx             # Root component
│   └── main.jsx            # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies
└── vite.config.js          # Build config
```

## 🛠️ Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## ⚡ Hot Module Replacement

Vite includes HMR - **any changes you make to the code will instantly update in the browser** without refreshing!

Try it:
1. Open `src/constants/gameConstants.js`
2. Change a ship name
3. Watch it update instantly in the browser!

## 🐛 Troubleshooting

### "Cannot find module..."
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
Vite will automatically use the next available port (5174, 5175, etc.)

### Audio doesn't play
Modern browsers require user interaction before playing audio. Click anywhere in the game first.

### Game is laggy
- Close other browser tabs
- Check browser console for errors (F12)
- Try a different browser (Chrome recommended)

## 📦 Building for Production

When ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready to upload to any static host:
- Vercel
- Netlify  
- GitHub Pages
- Any web server

See `DEPLOYMENT.md` for detailed deployment instructions.

## 🎨 Customization Ideas

### Easy Customizations
1. **Colors**: Edit `src/constants/gameConstants.js` - change ship colors
2. **Difficulty**: Adjust `speedMod` and `spawnRate` values
3. **Power-ups**: Modify duration in `NebulaRunner.jsx` (search for `300`)

### Advanced Customizations
1. **New Ships**: Add to SHIPS array with custom properties
2. **New Layouts**: Create new pattern logic in `gameUtils.js`
3. **Sound Effects**: Add to `audioUtils.js`
4. **New Power-ups**: Extend POWER_UPS in constants

## 📚 Learn More

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Framer Motion**: https://www.framer.com/motion
- **Tailwind CSS**: https://tailwindcss.com
- **Canvas API**: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

## 🎓 Code Tour

1. **Start here**: `src/components/NebulaRunner.jsx` - Main game component
2. **Game logic**: `src/utils/gameUtils.js` - Asteroid spawning, collisions
3. **Rendering**: `src/utils/renderUtils.js` - Canvas drawing functions  
4. **Music**: `src/utils/audioUtils.js` - Procedural audio
5. **Menus**: `src/components/menus/` - UI components

## ✅ You're All Set!

You now have a fully functional, production-ready React game!

**Next Steps:**
1. Play the game and get familiar with it
2. Try modifying some values in constants
3. Build for production when ready
4. Deploy and share with friends!

Need help? Check:
- README.md - Full documentation
- QUICKSTART.md - Quick reference
- DEPLOYMENT.md - How to publish
- PROJECT_STRUCTURE.md - File organization

Happy gaming! 🚀✨
