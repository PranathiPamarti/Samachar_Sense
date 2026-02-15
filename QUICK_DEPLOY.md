# 🚀 Quick Deploy to GitHub Pages (5 mins)

## Copy & Paste Commands

### 1. Replace YOUR_USERNAME and YOUR_REPO below, then run:

```bash
# Navigate to project
cd c:\Users\Pranathi\Desktop\Pranathi\Projects\AI_for_bharat

# Initialize git (already done)
git add .
git commit -m "Initial commit: SamacharSense app"

# Add your GitHub repo
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

---

## Steps to Deploy

### Step 1: Create GitHub Repo
- Go to https://github.com/new
- Name it `samachar-sense` (or similar)
- Keep it **Public**
- Click "Create repository"

### Step 2: Copy Your Repo URL
After creating repo, you'll see:
```
https://github.com/YOUR_USERNAME/samachar-sense.git
```

### Step 3: Run Commands Above

### Step 4: Enable Pages
1. Go to your repo on GitHub
2. Settings → Pages (left sidebar)
3. Build and deployment → Source: "GitHub Actions"
4. Wait 2-3 minutes ⏳

### Step 5: Visit Your Live App! 🎉
```
https://YOUR_USERNAME.github.io/samachar-sense/
```

---

## Alternative: Deploy to Vercel (Even Easier!)

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Import Project"
4. Select your GitHub repo
5. Click "Deploy"
6. Done! Your app is live at `vercel.app` URL ✨

---

## Files Already Prepared For You

✅ `.gitignore` - Ignores node_modules and build files
✅ `.github/workflows/deploy.yml` - Auto-deploys on push
✅ `vite.config.ts` - Updated for deployment base URL
✅ `DEPLOYMENT.md` - Detailed guide

---

## Build Already Tested ✓

```
✓ 2671 modules transformed
✓ dist/index.html                   0.46 kB
✓ dist/assets/index.css           118.00 kB
✓ dist/assets/index.js            943.96 kB
✓ built in 6.02s
```

Ready to deploy! 🚀
