# 🚀 Quick Start Guide

## Installation & Setup

Follow these steps to get Nebula Runner running on your machine:

### Step 1: Prerequisites
Make sure you have Node.js installed (version 16 or higher recommended)
- Check with: `node --version`
- Download from: https://nodejs.org/

### Step 2: Navigate to Project
```bash
cd nebula-runner-vite
```

### Step 3: Install Dependencies
```bash
npm install
```

This will install:
- React 18
- Vite
- Framer Motion
- Tailwind CSS
- And all other dependencies

### Step 4: Start Development Server
```bash
npm run dev
```

### Step 5: Open in Browser
The terminal will show you a URL (usually http://localhost:5173)
Open this URL in your browser and start playing!

## Troubleshooting

### Port Already in Use
If port 5173 is busy, Vite will automatically try the next available port.

### Dependencies Installation Issues
Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Build Issues
Make sure you're using a compatible Node.js version:
```bash
node --version  # Should be 16.x or higher
```

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Ready to Deploy?

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

That's it! Enjoy playing Nebula Runner! 🎮✨
