# 🚀 Deployment Guide - SamacharSense

This guide will help you deploy SamacharSense to GitHub Pages or other platforms.

## Option 1: GitHub Pages (Recommended) ⭐

### Prerequisites
- GitHub account (free at https://github.com)
- Git installed on your machine

### Step-by-Step Setup

#### 1. **Create a GitHub Repository**

1. Go to https://github.com/new
2. Create a new repository:
   - **Repository name:** `samachar-sense` (or any name)
   - **Description:** Smart News That Makes Sense
   - **Public** (for free GitHub Pages)
   - Click **Create repository**

#### 2. **Add Remote and Push Code**

```bash
# Navigate to your project
cd c:\Users\Pranathi\Desktop\Pranathi\Projects\AI_for_bharat

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/samachar-sense.git

# Rename branch to main (if needed)
git branch -M main

# Stage all files
git add .

# Commit
git commit -m "Initial commit: SamacharSense deployment"

# Push to GitHub
git push -u origin main
```

#### 3. **Enable GitHub Pages**

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Scroll down to **Pages** section (left sidebar)
4. Under **Build and deployment**:
   - **Source:** Select "GitHub Actions"
5. The workflow will automatically run!

#### 4. **Your App is Live!**

After the workflow completes (2-3 minutes), your app will be available at:
```
https://YOUR_USERNAME.github.io/samachar-sense/
```

Or if you created a `USERNAME.github.io` repo:
```
https://YOUR_USERNAME.github.io/
```

---

## Option 2: Vercel (Easiest - Free) ✨

### Step-by-Step Setup

#### 1. **Connect GitHub**
1. Go to https://vercel.com
2. Click **Sign up** → Choose "Continue with GitHub"
3. Authorize and sign in

#### 2. **Import Project**
1. Click **Add New** → **Project**
2. Click **Import Git Repository**
3. Paste your GitHub repo URL
4. Click **Import**

#### 4. **Configure Build**
- Framework: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`
- Click **Deploy**

#### 5. **Your App is Live!**
Vercel gives you a free URL like:
```
https://samachar-sense.vercel.app
```

Deploy automatically on every git push!

---

## Option 3: Netlify (Easy - Free) 🎨

### Step-by-Step Setup

#### 1. **Connect GitHub**
1. Go to https://netlify.com
2. Click **Sign up** → Choose "GitHub"
3. Authorize and sign in

#### 2. **Create New Site**
1. Click **Add new site** → **Import an existing project**
2. Choose **GitHub**
3. Select your `samachar-sense` repository

#### 3. **Configure Build**
- Build command: `npm run build`
- Publish directory: `dist`
- Click **Deploy site**

#### 4. **Your App is Live!**
Netlify gives you a free URL like:
```
https://samachar-sense-app.netlify.app
```

---

## Option 4: Docker + Any Server 🐳

### Create Dockerfile

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist /app/dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Build and Run
```bash
docker build -t samachar-sense .
docker run -p 3000:3000 samachar-sense
```

---

## Quick Build Commands

```bash
# Install dependencies (already done)
npm install

# Build for production
npm run build

# Preview build locally
npm run preview

# Check build size
npm run build -- --report
```

---

## Troubleshooting

### Base URL Issues
If your app is deployed in a subdirectory, it should work automatically with our setup:
- GitHub Pages: `https://username.github.io/repo-name/`
- The `.github/workflows/deploy.yml` sets the correct base URL

### Build Fails
```bash
# Clear cache and rebuild
npm cache clean --force
rm -rf node_modules dist
npm install
npm run build
```

### Custom Domain (GitHub Pages)

1. Buy a domain (e.g., from Namecheap, GoDaddy)
2. Go to your GitHub repo → **Settings** → **Pages**
3. Add your custom domain in the "Custom domain" field
4. Update DNS records at your domain registrar

---

## My Recommendation

**Use Vercel or Netlify** - They're easiest and fastest! 

**Use GitHub Pages** - If you want everything on GitHub (100% free, integrated).

---

## Need Help?

1. Check GitHub Actions tab for deployment logs
2. Vercel/Netlify show build logs in their dashboard
3. All platforms provide free SSL certificates

**Your app is ready to ship! 🚀**
