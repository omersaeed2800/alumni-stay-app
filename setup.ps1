# Setup Script for Stay Over App (Windows PowerShell)
# This script helps automate the setup process

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Stay Over App - Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion is installed" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if .env file exists
Write-Host "`nChecking for .env file..." -ForegroundColor Yellow
if (Test-Path ".env") {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
    $overwrite = Read-Host "Do you want to overwrite it? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "Keeping existing .env file" -ForegroundColor Yellow
    } else {
        Remove-Item ".env"
        Write-Host "Creating new .env file..." -ForegroundColor Yellow
    }
} else {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
}

# Create .env file if it doesn't exist
if (-not (Test-Path ".env")) {
    @"
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/university_stay_network

# NextAuth Configuration
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Platform Fee (in cents, e.g., 1000 = $10.00)
PLATFORM_FEE_AMOUNT=1000

# Cloudinary Configuration
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name

# Resend Configuration (Email Service)
RESEND_API_KEY=re_your_resend_api_key

# Admin Configuration
ADMIN_EMAIL=admin@example.com

# Node Environment
NODE_ENV=development
"@ | Out-File -FilePath ".env" -Encoding utf8
    Write-Host "✓ .env file created" -ForegroundColor Green
}

# Generate NextAuth secret
Write-Host "`nGenerating NextAuth secret..." -ForegroundColor Yellow
$secret = node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
$envContent = Get-Content ".env" -Raw
$envContent = $envContent -replace "NEXTAUTH_SECRET=", "NEXTAUTH_SECRET=$secret"
Set-Content -Path ".env" -Value $envContent -NoNewline
Write-Host "✓ NextAuth secret generated" -ForegroundColor Green

# Install dependencies
Write-Host "`nInstalling dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Edit .env file with your credentials:" -ForegroundColor White
Write-Host "   - DATABASE_URL (PostgreSQL connection string)" -ForegroundColor White
Write-Host "   - Stripe keys (from https://dashboard.stripe.com/apikeys)" -ForegroundColor White
Write-Host "   - Cloudinary credentials (from https://console.cloudinary.com)" -ForegroundColor White
Write-Host "   - Resend API key (from https://resend.com/api-keys)" -ForegroundColor White
Write-Host ""
Write-Host "2. Set up database:" -ForegroundColor White
Write-Host "   npm run db:generate" -ForegroundColor Gray
Write-Host "   npm run db:push" -ForegroundColor Gray
Write-Host "   npm run db:seed" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start development server:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "For detailed instructions, see SETUP_COMPLETE.md" -ForegroundColor Cyan
Write-Host ""

