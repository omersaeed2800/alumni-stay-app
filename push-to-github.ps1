# PowerShell Script to Push Stay Over App to GitHub
# Run this script after configuring your git identity

Write-Host "=== Push Stay Over App to GitHub ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is configured
$gitName = git config user.name
$gitEmail = git config user.email

if (-not $gitName -or -not $gitEmail) {
    Write-Host "❌ Git identity not configured!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please run these commands first:" -ForegroundColor Yellow
    Write-Host "  git config --global user.name 'Your Name'" -ForegroundColor White
    Write-Host "  git config --global user.email 'your.email@example.com'" -ForegroundColor White
    Write-Host ""
    Write-Host "Then run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Git configured: $gitName <$gitEmail>" -ForegroundColor Green
Write-Host ""

# Check if there are uncommitted changes
$status = git status --short
if ($status) {
    Write-Host "📦 Creating commit..." -ForegroundColor Cyan
    git add .
    git commit -m "Initial commit: Stay Over App - Complete student-alumni accommodation platform"
    Write-Host "✅ Commit created!" -ForegroundColor Green
    Write-Host ""
} else {
    $lastCommit = git log -1 --oneline 2>$null
    if ($lastCommit) {
        Write-Host "✅ Files already committed" -ForegroundColor Green
        Write-Host "   Latest: $lastCommit" -ForegroundColor Gray
        Write-Host ""
    } else {
        Write-Host "⚠️  No commits found. Creating initial commit..." -ForegroundColor Yellow
        git commit -m "Initial commit: Stay Over App - Complete student-alumni accommodation platform"
        Write-Host "✅ Commit created!" -ForegroundColor Green
        Write-Host ""
    }
}

# Check if remote is configured
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host "⚠️  GitHub remote not configured!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Create a repository on GitHub: https://github.com/new" -ForegroundColor White
    Write-Host "2. Copy the repository URL (e.g., https://github.com/username/repo.git)" -ForegroundColor White
    Write-Host ""
    $repoUrl = Read-Host "Enter your GitHub repository URL"
    
    if ($repoUrl) {
        Write-Host ""
        Write-Host "🔗 Adding remote..." -ForegroundColor Cyan
        git remote add origin $repoUrl
        Write-Host "✅ Remote added!" -ForegroundColor Green
        Write-Host ""
    } else {
        Write-Host "❌ No URL provided. Exiting." -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✅ GitHub remote configured: $remote" -ForegroundColor Green
    Write-Host ""
}

# Rename branch to main if needed
$currentBranch = git branch --show-current
if ($currentBranch -ne "main") {
    Write-Host "🔄 Renaming branch to 'main'..." -ForegroundColor Cyan
    git branch -M main
    Write-Host "✅ Branch renamed!" -ForegroundColor Green
    Write-Host ""
}

# Push to GitHub
Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Cyan
Write-Host "   (You may be asked for authentication)" -ForegroundColor Gray
Write-Host ""

try {
    git push -u origin main
    Write-Host ""
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your repository is now on GitHub!" -ForegroundColor Cyan
    Write-Host "Visit: https://github.com/$(git remote get-url origin | Select-String -Pattern 'github.com/([^/]+/[^/]+)' | ForEach-Object { $_.Matches.Groups[1].Value })" -ForegroundColor White
} catch {
    Write-Host ""
    Write-Host "❌ Push failed!" -ForegroundColor Red
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Common issues:" -ForegroundColor Yellow
    Write-Host "- Authentication failed: Use a Personal Access Token instead of password" -ForegroundColor White
    Write-Host "- Repository doesn't exist: Create it on GitHub first" -ForegroundColor White
    Write-Host "- Wrong URL: Check your repository URL" -ForegroundColor White
    Write-Host ""
    Write-Host "See PUSH_TO_GITHUB.md for detailed instructions." -ForegroundColor Gray
}

