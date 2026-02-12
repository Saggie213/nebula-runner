# 🚀 Deployment Guide

## Quick Deploy Options

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite - just click "Deploy"!

### Option 2: Netlify
1. Build your project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder
4. Done!

Or use Netlify CLI:
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

### Option 3: GitHub Pages
1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. Add to vite.config.js:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/nebula-runner/' // Your repo name
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

### Option 4: Any Static Host
1. Build: `npm run build`
2. Upload the `dist` folder to your host
3. Configure your server to serve `index.html` for all routes

## Environment Variables

This project doesn't require any environment variables by default.

## Performance Tips

- The production build is optimized automatically by Vite
- All assets are minified and bundled
- Canvas rendering is already optimized
- Audio context is managed efficiently

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support  
- Safari: ✅ Full support
- Mobile browsers: ✅ Works (but keyboard controls need touch alternative)

## Post-Deployment Checklist

- [ ] Test all menu selections work
- [ ] Test game plays smoothly
- [ ] Test audio works (user interaction required for autoplay)
- [ ] Test on mobile (if adding touch controls)
- [ ] Check high score persists (localStorage)
- [ ] Verify all animations are smooth

## Custom Domain

Most hosts (Vercel, Netlify) make it easy to add a custom domain through their dashboard.

Happy deploying! 🎮
