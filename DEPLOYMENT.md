# Deployment Guide

This guide covers deploying the Habit Tracker to various hosting platforms.

## Quick Deploy Options

### 1. Vercel (Recommended) ⚡

**One-Click Deploy:**
1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel auto-detects Vite settings
6. Click "Deploy"

**CLI Deploy:**
```bash
npm install -g vercel
vercel login
vercel
```

**Configuration:** Already included in `vercel.json`

---

### 2. Netlify 🌐

**Drag & Drop:**
1. Run `npm run build`
2. Visit [netlify.com](https://netlify.com)
3. Drag the `dist` folder to Netlify Drop

**Git Deploy:**
1. Push code to GitHub/GitLab
2. Connect repository in Netlify
3. Settings auto-loaded from `netlify.toml`
4. Click "Deploy"

**CLI Deploy:**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

### 3. GitHub Pages 📄

**Setup:**
1. Add to `vite.config.js`:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/habit-tracker/', // Your repo name
   })
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add to `package.json` scripts:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages in repository settings (use `gh-pages` branch)

---

### 4. Cloudflare Pages ☁️

1. Push code to GitHub
2. Visit [Cloudflare Pages](https://pages.cloudflare.com)
3. Connect repository
4. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Framework preset:** None (or Vite)
5. Deploy

---

### 5. Firebase Hosting 🔥

**Setup:**
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
```

**firebase.json:**
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

**Deploy:**
```bash
npm run build
firebase deploy
```

---

## Post-Deployment Checklist

✅ Verify calendar displays correctly  
✅ Test habit creation and deletion  
✅ Check localStorage persistence  
✅ Test on mobile device  
✅ Verify month navigation  
✅ Check statistics calculations  
✅ Test responsive design  

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings → Custom Domains
2. Add domain
3. Configure DNS (automatic with Netlify DNS)

## Troubleshooting

**Issue:** Blank page after deployment  
**Fix:** Check that `base` in `vite.config.js` matches your deployment path

**Issue:** 404 on page refresh  
**Fix:** Ensure rewrites/redirects are configured (already in config files)

**Issue:** Assets not loading  
**Fix:** Verify build output in `dist/` directory

## Performance Optimization

Already optimized:
- ✅ Code splitting (Vite automatic)
- ✅ CSS minification
- ✅ Tree shaking
- ✅ Gzip compression (hosting platform)

Optional improvements:
- Add service worker for offline support
- Implement lazy loading for components
- Use React.memo for heavy components

## Monitoring

No analytics included by default (privacy-first).

To add analytics:
- Google Analytics
- Plausible (privacy-friendly)
- Simple Analytics

## Cost

All recommended platforms offer **free tiers** suitable for this application:
- Vercel: Unlimited personal projects
- Netlify: 100GB bandwidth/month
- GitHub Pages: Unlimited for public repos
- Cloudflare Pages: Unlimited requests
- Firebase: 10GB bandwidth/month

---

**Recommended:** Deploy to Vercel for the best developer experience and performance.

