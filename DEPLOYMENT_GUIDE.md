# 📚 GitHub Pages Deployment Guide for Jonaz's Portfolio

Your beautiful portfolio website has been created! Follow these steps to deploy it to GitHub Pages.

## ⚠️ Important: Install Git First

Since Git isn't currently available on your system, you'll need to install it first.

### Step 1: Install Git

1. Go to: https://git-scm.com/download/win
2. Download and run the installer
3. Use default settings (click "Next" through the installation)
4. **Important**: Make sure "Add Git to PATH" is selected during installation
5. After installation, restart your computer

## Step 2: Verify Git Installation

After restarting, open PowerShell (or Command Prompt) and run:
```
git --version
```

You should see something like: `git version 2.x.x.windows.1`

## Step 3: Configure Git (Run in PowerShell)

Navigate to your portfolio folder and run these commands:

```powershell
cd "c:\Users\Primula\Documents\Python codes"

git config user.name "Jonaz"
git config user.email "240309181+jonazroshanthan-create@users.noreply.github.com"
```

## Step 4: Initialize Local Git Repository

Run these commands in PowerShell:

```powershell
git init
git add .
git commit -m "Initial portfolio website commit - Personal portfolio for Jonaz"
```

## Step 5: Create GitHub Repository

1. Go to: https://github.com/new
2. Create a repository named: **jonazroshanthan-create.github.io**
3. Make it Public ✓
4. Do NOT initialize with README (you already have one)
5. Click "Create repository"

## Step 6: Connect Local Repo to GitHub

In PowerShell, run:

```powershell
git branch -M main
git remote add origin https://github.com/jonazroshanthan-create/jonazroshanthan-create.github.io.git
git push -u origin main
```

## Step 7: Create GitHub Personal Access Token

Since you're using HTTPS (not SSH), you'll need a GitHub Personal Access Token:

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token"
3. Select "classic" token type
4. Give it a name like "portfolio-deployment"
5. Select these scopes:
   - ✓ repo (all)
   - ✓ workflow
6. Click "Generate token"
7. **Copy the token immediately** - you won't see it again!

## Step 8: Push to GitHub (Interactive)

When you run the `git push` command, you'll be prompted for:

**Username**: jonazroshanthan-create
**Password**: Paste your Personal Access Token (not your GitHub password!)

## Step 9: Verify Deployment

1. Go to: https://github.com/jonazroshanthan-create/jonazroshanthan-create.github.io/settings/pages
2. Verify that GitHub Pages is enabled
3. Wait 2-5 minutes for the site to build
4. Your portfolio will be live at: **https://jonazroshanthan-create.github.io**

## 📁 Files Included

Your portfolio includes:
- `index.html` - Main portfolio page
- `styles.css` - Beautiful styling with gradients and animations
- `script.js` - Smooth scrolling and animations
- `README.md` - Project documentation
- `.gitignore` - Git ignore file

## 🎨 Customizing Your Portfolio

After deployment, you can customize:

### Edit Content (in index.html):
- Add your actual project links
- Update project descriptions
- Add more skills

### Edit Colors (in styles.css):
Change the colors in the `:root` section:
```css
--primary-color: #6366f1;
--secondary-color: #8b5cf6;
--accent-color: #ec4899;
```

### Add Your Projects:
Edit the "My Projects" section with:
- Real project names
- Your project descriptions
- Links to your GitHub projects

## 🔄 Making Updates

After your first deployment, to make changes:

```powershell
# Make changes to files
# Then run:
git add .
git commit -m "Update portfolio - describe your changes"
git push
```

## ✅ Troubleshooting

**"git: command not found"**
- Make sure Git is installed
- Restart PowerShell after installing Git
- Add git.exe to Windows PATH

**Push rejected (permission denied)**
- Make sure you created the Personal Access Token
- Double-check your token hasn't expired
- Use your token as password, not your GitHub password

**Site not showing up**
- GitHub Pages can take 2-5 minutes to build
- Check the "Pages" settings in your repo
- Make sure the branch is set to "main"

## 📞 Support Resources

- Git Documentation: https://git-scm.com/doc
- GitHub Pages Help: https://docs.github.com/en/pages
- GitHub Personal Access Tokens: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token

## 🎉 You're Ready!

Follow these steps in order and your portfolio will be live on GitHub Pages. Good luck, Jonaz! 🚀

---

**Quick Reference - Commands to Run in PowerShell:**

```powershell
# Navigate to your portfolio folder
cd "c:\Users\Primula\Documents\Python codes"

# Configure Git (first time only)
git config user.name "Jonaz"
git config user.email "240309181+jonazroshanthan-create@users.noreply.github.com"

# Initialize and commit (first time only)
git init
git add .
git commit -m "Initial portfolio website"

# Set branch and push (first time only)
git branch -M main
git remote add origin https://github.com/jonazroshanthan-create/jonazroshanthan-create.github.io.git
git push -u origin main

# For future updates
git add .
git commit -m "Your update message here"
git push
```

Enjoy your new portfolio! 🌟
