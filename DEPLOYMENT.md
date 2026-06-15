# 🚀 Deployment Guide: GitHub → Vercel

## Step 1: Initialize Git and Push to GitHub

### 1.1 Initialize Git in your project folder

```bash
cd road-management
git init
git add .
git commit -m "Initial commit: Road Management System v1.0"
```

### 1.2 Create a new repository on GitHub

1. Go to [github.com](https://github.com)
2. Sign in to your account
3. Click **"New"** (top left) to create a new repository
4. Name it: `road-management`
5. Add description: "Priority-based road maintenance calculator"
6. Choose **Public** (for Vercel deployment)
7. Click **Create repository**

### 1.3 Connect local repo to GitHub

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/road-management.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Step 2: Deploy to Vercel

### 2.1 Sign up / Sign in to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** or **Sign In**
3. Choose **Sign in with GitHub** for easiest setup
4. Authorize Vercel to access your GitHub account

### 2.2 Import your GitHub repository

1. Click **New Project** (top right)
2. Select **Import Git Repository**
3. Paste your repository URL:
   ```
   https://github.com/YOUR_USERNAME/road-management.git
   ```
4. Click **Continue**

### 2.3 Configure project settings

- **Project Name**: `road-management` (auto-filled)
- **Framework**: Select **Other** (it's a static site)
- **Root Directory**: Leave as `.`
- No build command needed (it's a static site)
- **Output Directory**: Leave blank

Click **Deploy**

### 2.4 Wait for deployment

Vercel will:
1. Clone your repository
2. Build and optimize your site
3. Assign you a unique URL like: `https://road-management-xxxx.vercel.app`

**Deployment complete!** 🎉

---

## Step 3: Access Your Deployed Application

Once deployed, your app will be live at a URL like:
```
https://road-management-xxxx.vercel.app
```

You can:
- Share this URL with others
- Use it to add roads and see results
- Access it from any device with internet

---

## Step 4: Make Updates and Redeploy

### Workflow for updates:

1. Make changes to your local files
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update: [describe changes]"
   git push
   ```

3. Vercel automatically redeploys your site within seconds!
   - No need to manually redeploy
   - You'll see a deployment in the Vercel dashboard

---

## 🎨 Customization Options on Vercel

### Set a Custom Domain
1. Go to your Vercel project dashboard
2. Settings → Domains
3. Add your custom domain (requires domain purchase)

### Environment Variables (if needed later)
1. Settings → Environment Variables
2. Add any secrets or config values

### Deployment Previews
- Every git branch gets a preview URL automatically
- Share pre-release versions with teammates

---

## 📊 Monitor Your Deployment

In Vercel Dashboard:
- **Deployments**: See all deployment history
- **Analytics**: Track page views and performance
- **Logs**: Debug any issues
- **Settings**: Manage domain, environment, etc.

---

## 🔧 Troubleshooting

### Issue: "Cannot find module" or blank page
**Solution**: Make sure all file paths in `index.html` are correct:
```html
<link rel="stylesheet" href="style.css">  <!-- Not /style.css -->
<script src="script.js"></script>          <!-- Not /script.js -->
```

### Issue: Charts not loading
**Solution**: Check that Chart.js CDN link is accessible:
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

### Issue: localStorage not working on Vercel
**Solution**: localStorage works fine on Vercel. Check browser console for errors.

---

## 📝 Useful Commands

```bash
# Check git status
git status

# View commit history
git log --oneline

# Create a new branch for features
git checkout -b feature/new-feature

# Switch back to main
git checkout main

# Pull latest changes from GitHub
git pull origin main
```

---

## ✅ Checklist Before First Deployment

- [ ] All 3 files created (HTML, CSS, JS)
- [ ] Test locally in browser - works correctly
- [ ] Git initialized and files committed
- [ ] Repository created on GitHub
- [ ] Local repo connected to GitHub (remote added)
- [ ] All files pushed to GitHub
- [ ] Vercel account created
- [ ] Repository imported to Vercel
- [ ] Deployment successful
- [ ] Live URL working in browser

---

## 🎯 Next Steps

After deployment:
1. Test the live URL thoroughly
2. Share with friends/colleagues
3. Make improvements based on feedback
4. Add more features (export CSV, map view, etc.)
5. Consider adding a backend database later

---

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **GitHub Docs**: https://docs.github.com
- **Git Guide**: https://git-scm.com/doc
- **Chart.js Docs**: https://www.chartjs.org/docs

---

**Your Road Management System is now live on the internet!** 🌐

Start by entering road data and see your interactive charts instantly!
