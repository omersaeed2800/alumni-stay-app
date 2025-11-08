# GitHub Setup Script for Stay Over App
# Run this script after configuring your Git identity

Write-Host "=== GitHub Setup for Stay Over App ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is configured
$gitName = git config user.name
$gitEmail = git config user.email

if (-not $gitName -or -not $gitEmail) {
    Write-Host "⚠️  Git user identity is not configured!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please run these commands first:" -ForegroundColor Yellow
    Write-Host "  git config --global user.name 'Your Name'" -ForegroundColor White
    Write-Host "  git config --global user.email 'your.email@example.com'" -ForegroundColor White
    Write-Host ""
    Write-Host "Then run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Git is configured:" -ForegroundColor Green
Write-Host "   Name: $gitName" -ForegroundColor White
Write-Host "   Email: $gitEmail" -ForegroundColor White
Write-Host ""

# Check if git repo is initialized
if (-not (Test-Path .git)) {
    Write-Host "Initializing git repository..." -ForegroundColor Cyan
    git init
}

# Check if files are staged
$status = git status --short
if ($status) {
    Write-Host "📦 Staging all files..." -ForegroundColor Cyan
    git add .
    Write-Host "✅ Files staged!" -ForegroundColor Green
    Write-Host ""
}

# Check if there are commits
$lastCommit = git log -1 --oneline 2>$null
if (-not $lastCommit) {
    Write-Host "📝 Creating initial commit..." -ForegroundColor Cyan
    git commit -m "Initial commit: Stay Over App"
    Write-Host "✅ Initial commit created!" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "✅ Repository already has commits" -ForegroundColor Green
    Write-Host "   Latest: $lastCommit" -ForegroundColor Gray
    Write-Host ""
}

# Check if remote is configured
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host "⚠️  GitHub remote is not configured!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Create a repository on GitHub: https://github.com/new" -ForegroundColor White
    Write-Host "2. Copy the repository URL (e.g., https://github.com/username/repo.git)" -ForegroundColor White
    Write-Host "3. Run this command:" -ForegroundColor White
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git" -ForegroundColor Yellow
    Write-Host "4. Then run:" -ForegroundColor White
    Write-Host "   git branch -M main" -ForegroundColor Yellow
    Write-Host "   git push -u origin main" -ForegroundColor Yellow
    Write-Host ""
} else {
    Write-Host "✅ GitHub remote is configured:" -ForegroundColor Green
    Write-Host "   $remote" -ForegroundColor White
    Write-Host ""
    Write-Host "To push your code, run:" -ForegroundColor Cyan
    Write-Host "   git push -u origin main" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host "=== Setup Complete ===" -ForegroundColor Green
Write-Host ""
Write-Host "For detailed instructions, see: GITHUB_SETUP.md" -ForegroundColor Gray

