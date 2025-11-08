# GitHub Setup Guide for Stay Over App

This guide will help you connect your Stay Over App to GitHub and upload all your files.

## Step 1: Configure Git (If Not Already Done)

Before committing, you need to configure your Git identity. Run these commands in your terminal:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

**Replace with your actual name and email** (preferably the email associated with your GitHub account).

---

## Step 2: Create a GitHub Repository

1. **Go to GitHub**: [https://github.com](https://github.com)
2. **Sign in** to your account (or create one if you don't have it)
3. **Click the "+" icon** in the top right corner
4. **Select "New repository"**
5. **Repository settings:**
   - **Name**: `stay-over-app` (or any name you prefer)
   - **Description**: "University Stay Over Network App" (optional)
   - **Visibility**: Choose **Public** or **Private**
   - **DO NOT** check "Initialize this repository with a README" (we already have files)
   - **DO NOT** add .gitignore or license (we already have these)
6. **Click "Create repository"**

---

## Step 3: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

### Option A: If you haven't committed yet (fresh setup)

```powershell
cd "C:\Users\omers\OneDrive\Documents\Claude code\Stay over app"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git branch -M main
git push -u origin main
```

### Option B: If you already have commits (recommended)

```powershell
cd "C:\Users\omers\OneDrive\Documents\Claude code\Stay over app"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your GitHub username and **`YOUR_REPOSITORY_NAME`** with the repository name you created.

---

## Step 4: Authentication

When you push, GitHub may ask for authentication. You have two options:

### Option A: Personal Access Token (Recommended)

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name (e.g., "Stay Over App")
4. Select scopes: Check **"repo"** (full control of private repositories)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. When git asks for a password, paste the token instead

### Option B: GitHub CLI (Alternative)

1. Install GitHub CLI: [https://cli.github.com](https://cli.github.com)
2. Run: `gh auth login`
3. Follow the prompts to authenticate

---

## Step 5: Verify Upload

After pushing, refresh your GitHub repository page. You should see all your files there!

---

## Quick Command Reference

```powershell
# Navigate to project directory
cd "C:\Users\omers\OneDrive\Documents\Claude code\Stay over app"

# Check git status
git status

# View remote repositories
git remote -v

# Push changes to GitHub
git push

# Pull changes from GitHub
git pull

# View commit history
git log
```

---

## Troubleshooting

### "remote origin already exists"
If you get this error, remove the existing remote first:
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
```

### "Authentication failed"
- Make sure you're using a Personal Access Token, not your password
- Check that the token has the "repo" scope enabled
- Verify your GitHub username is correct

### "Permission denied"
- Check that you have access to the repository
- Verify the repository URL is correct
- Make sure you're authenticated with the correct GitHub account

---

## Important Notes

- ✅ Your `.env` file is already excluded (it's in `.gitignore`)
- ✅ `node_modules` is excluded (it's in `.gitignore`)
- ✅ Sensitive files are protected
- ⚠️ Never commit your `.env` file or API keys to GitHub!

---

## Next Steps After Uploading

1. ✅ Set up GitHub Actions for CI/CD (optional)
2. ✅ Add collaborators if needed
3. ✅ Set up branch protection rules (optional)
4. ✅ Configure GitHub Pages if needed (optional)

Happy coding! 🚀

