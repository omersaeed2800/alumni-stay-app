# Quick Guide: Push to GitHub

Follow these steps to upload your Stay Over App to GitHub:

## Step 1: Configure Git Identity (One-Time Setup)

**You need to set your name and email first.** Run these commands in PowerShell:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Replace with your actual name and GitHub email.

---

## Step 2: Create Initial Commit

After setting your git identity, run:

```powershell
cd "C:\Users\omers\OneDrive\Documents\Claude code\Stay over app"
git commit -m "Initial commit: Stay Over App - Complete student-alumni accommodation platform"
```

---

## Step 3: Create GitHub Repository

1. Go to **https://github.com/new**
2. **Repository name**: `stay-over-app` (or any name you like)
3. **Description**: "University Stay Network - Student-Alumni Accommodation Platform"
4. Choose **Public** or **Private**
5. **DO NOT** check "Initialize this repository with a README"
6. Click **"Create repository"**

---

## Step 4: Connect and Push

After creating the repository, GitHub will show you commands. Run these:

```powershell
cd "C:\Users\omers\OneDrive\Documents\Claude code\Stay over app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- `YOUR_REPO_NAME` with the repository name you created

**Example:**
```powershell
git remote add origin https://github.com/omers/stay-over-app.git
git push -u origin main
```

---

## Step 5: Authentication

When you run `git push`, GitHub will ask for authentication:

### Option A: Personal Access Token (Recommended)

1. Go to: **https://github.com/settings/tokens**
2. Click **"Generate new token (classic)"**
3. Name it: "Stay Over App"
4. Check the **"repo"** scope (full control)
5. Click **"Generate token"**
6. **Copy the token** (you won't see it again!)
7. When git asks for password, **paste the token** (not your password)

### Option B: GitHub CLI

```powershell
# Install GitHub CLI first, then:
gh auth login
```

---

## Quick Commands Summary

```powershell
# 1. Set git identity (if not done)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 2. Commit files
git commit -m "Initial commit: Stay Over App"

# 3. Rename branch to main
git branch -M main

# 4. Add GitHub remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 5. Push to GitHub
git push -u origin main
```

---

## Troubleshooting

### "Author identity unknown"
→ Run Step 1 to configure git identity

### "remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### "Authentication failed"
→ Make sure you're using a Personal Access Token, not your password
→ Check that the token has "repo" scope enabled

### "Permission denied"
→ Verify your GitHub username is correct
→ Check that the repository exists and you have access

---

## Done! ✅

After pushing, refresh your GitHub repository page and you'll see all your files!

All sensitive files (`.env`, `node_modules`) are already excluded via `.gitignore`.

