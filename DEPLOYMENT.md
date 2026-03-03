# Deployment Guide

This guide will walk you through deploying ExamPractice Pro to GitHub and Cloudflare Pages.

## Table of Contents
1. [GitHub Setup](#github-setup)
2. [Cloudflare Pages Setup](#cloudflare-pages-setup)
3. [Environment Variables](#environment-variables)
4. [Automatic Deployment](#automatic-deployment)
5. [Custom Domain (Optional)](#custom-domain-optional)

---

## GitHub Setup

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it `exampractice-pro`
4. Choose "Public" or "Private"
5. Click "Create repository"

### Step 2: Push Your Code

Open a terminal in your project folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: ExamPractice Pro"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/exampractice-pro.git

# Push to GitHub
git push -u origin main
```

**Verify:** Go to `https://github.com/YOUR_USERNAME/exampractice-pro` - your code should be there.

---

## Cloudflare Pages Setup

### Step 1: Create Cloudflare Account

1. Go to [Cloudflare](https://dash.cloudflare.com/sign-up)
2. Sign up with email or use "Sign up with GitHub"
3. Verify your email

### Step 2: Create Pages Project

1. In Cloudflare Dashboard, click "Pages" in the left sidebar
2. Click "Create a project"
3. Select "Connect to Git"
4. Click "Connect GitHub" and authorize Cloudflare
5. Select your `exampractice-pro` repository
6. Click "Begin setup"

### Step 3: Configure Build Settings

Enter these settings:

| Setting | Value |
|---------|-------|
| Project name | `exampractice-pro` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |

Click "Save and Deploy"

**Wait 2-3 minutes** for the first deployment.

### Step 4: Get Your Site URL

After deployment completes, you'll see:
- **Site URL**: `https://exampractice-pro.pages.dev`
- **Preview URLs** for each deployment

---

## Environment Variables

### Step 1: Get API Keys

#### Google OAuth (for Drive Integration)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project → Name it "ExamPractice Pro"
3. Go to "APIs & Services" → "Library"
4. Search "Google Drive API" → Click "Enable"
5. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
6. Configure consent screen:
   - User Type: "External"
   - App name: "ExamPractice Pro"
   - User support email: your email
   - Developer contact: your email
   - Click "Save and Continue" through all steps
7. Create OAuth client ID:
   - Application type: "Web application"
   - Name: "ExamPractice Pro Web"
   - Authorized JavaScript origins:
     - `http://localhost:5173` (for development)
     - `https://exampractice-pro.pages.dev` (your Cloudflare URL)
   - Click "Create"
8. **Copy the Client ID** (looks like: `123456789-abc123.apps.googleusercontent.com`)

#### Google Gemini API (for AI Generation)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. **Copy the API Key**

#### OpenAI API (Alternative to Gemini)

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. **Copy the API Key**

### Step 2: Add Secrets to GitHub

1. Go to your GitHub repository
2. Click "Settings" → "Secrets and variables" → "Actions"
3. Click "New repository secret"
4. Add these secrets:

| Secret Name | Value |
|-------------|-------|
| `VITE_GOOGLE_CLIENT_ID` | Your Google Client ID |
| `VITE_GEMINI_API_KEY` | Your Gemini API Key |
| `VITE_OPENAI_API_KEY` | Your OpenAI API Key (optional) |

### Step 3: Add Secrets to Cloudflare

1. In Cloudflare Dashboard, go to your Pages project
2. Click "Settings" → "Environment variables"
3. Click "Add variable"
4. Add the same variables as above

---

## Automatic Deployment

### How It Works

The included GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically:

1. **On every push to `main`:**
   - Builds the project
   - Deploys to Cloudflare Pages
   - Takes ~3 minutes

2. **On every Pull Request:**
   - Creates a preview deployment
   - Posts preview URL as a comment

### Monitoring Deployments

**GitHub:**
- Go to repository → "Actions" tab
- See all workflow runs
- Click any run to see logs

**Cloudflare:**
- Go to Pages project → "Deployments" tab
- See all deployments
- Click any deployment for details

### Manual Deployment

If automatic deployment fails:

```bash
# Build locally
npm run build

# Deploy manually via Wrangler (optional)
npm install -g wrangler
wrangler pages deploy dist --project-name=exampractice-pro
```

---

## Custom Domain (Optional)

### Step 1: Buy a Domain

Purchase from any registrar:
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/)
- [Namecheap](https://namecheap.com)
- [Google Domains](https://domains.google)

### Step 2: Add to Cloudflare

1. In Cloudflare Dashboard, go to your Pages project
2. Click "Custom domains" tab
3. Click "Set up a custom domain"
4. Enter your domain (e.g., `exampractice.pro`)
5. Click "Continue"

### Step 3: Configure DNS

Cloudflare will give you DNS records to add:

**Option A: Use Cloudflare DNS (Recommended)**
1. Add your domain to Cloudflare
2. Change nameservers at your registrar to Cloudflare's
3. Cloudflare manages DNS automatically

**Option B: Use Registrar DNS**
1. Add a CNAME record:
   - Name: `@` or `www`
   - Value: `exampractice-pro.pages.dev`
   - TTL: Auto

### Step 4: Enable HTTPS

Cloudflare automatically provides:
- Free SSL certificate
- HTTPS redirect
- HTTP/2 and HTTP/3

**Verify:** Visit `https://yourdomain.com` - should show secure lock icon.

---

## Troubleshooting

### Build Failures

**Error: "npm ci failed"**
```bash
# Delete node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Commit new lock file
git add package-lock.json
git commit -m "Update lock file"
git push
```

**Error: "Build command not found"**
- Check `package.json` has `"build": "tsc -b && vite build"`
- Verify Node.js version is 18+

### Deployment Issues

**Site shows 404:**
- Check `dist` folder exists after build
- Verify build output directory is `dist` in Cloudflare settings

**Environment variables not working:**
- Variables must start with `VITE_` to be accessible in browser
- Re-deploy after adding variables

**Google OAuth not working:**
- Add your Cloudflare URL to authorized origins in Google Cloud Console
- URL format: `https://your-project.pages.dev`

### Getting Help

1. Check [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
2. Open a GitHub issue
3. Join [Cloudflare Discord](https://discord.gg/cloudflaredev)

---

## Cost Breakdown

| Service | Cost |
|---------|------|
| GitHub | Free (public repos) |
| Cloudflare Pages | Free (500 builds/month) |
| Google Drive API | Free (1B requests/day) |
| Gemini API | Free tier: 60 requests/min |
| Custom Domain | ~$10-15/year |

**Total: FREE** (without custom domain)

---

## Next Steps

After deployment:

1. ✅ Test all features on the live site
2. ✅ Set up Google Analytics
3. ✅ Configure error tracking (Sentry)
4. ✅ Add a custom domain (optional)
5. ✅ Share with students!

---

**Your app is now live and ready to help students excel! 🎉**
