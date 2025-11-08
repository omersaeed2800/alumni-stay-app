#!/bin/bash

# Setup Script for Stay Over App (Mac/Linux)
# This script helps automate the setup process

echo "========================================"
echo "Stay Over App - Setup Script"
echo "========================================"
echo ""

# Check if Node.js is installed
echo "Checking Node.js installation..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✓ Node.js $NODE_VERSION is installed"
else
    echo "✗ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check if .env file exists
echo ""
echo "Checking for .env file..."
if [ -f ".env" ]; then
    echo "✓ .env file already exists"
    read -p "Do you want to overwrite it? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Keeping existing .env file"
    else
        rm .env
        echo "Creating new .env file..."
    fi
else
    echo "Creating .env file..."
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    cat > .env << 'EOF'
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
EOF
    echo "✓ .env file created"
fi

# Generate NextAuth secret
echo ""
echo "Generating NextAuth secret..."
SECRET=$(openssl rand -base64 32)
if [ $? -eq 0 ]; then
    # Replace NEXTAUTH_SECRET in .env file
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        sed -i '' "s/NEXTAUTH_SECRET=.*/NEXTAUTH_SECRET=$SECRET/" .env
    else
        # Linux
        sed -i "s/NEXTAUTH_SECRET=.*/NEXTAUTH_SECRET=$SECRET/" .env
    fi
    echo "✓ NextAuth secret generated"
else
    echo "⚠ Could not generate secret using openssl, using node instead..."
    SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
    if [[ "$OSTYPE" == "darwin"* ]]; then
        sed -i '' "s/NEXTAUTH_SECRET=.*/NEXTAUTH_SECRET=$SECRET/" .env
    else
        sed -i "s/NEXTAUTH_SECRET=.*/NEXTAUTH_SECRET=$SECRET/" .env
    fi
    echo "✓ NextAuth secret generated"
fi

# Install dependencies
echo ""
echo "Installing dependencies..."
npm install
if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
else
    echo "✗ Failed to install dependencies"
    exit 1
fi

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Edit .env file with your credentials:"
echo "   - DATABASE_URL (PostgreSQL connection string)"
echo "   - Stripe keys (from https://dashboard.stripe.com/apikeys)"
echo "   - Cloudinary credentials (from https://console.cloudinary.com)"
echo "   - Resend API key (from https://resend.com/api-keys)"
echo ""
echo "2. Set up database:"
echo "   npm run db:generate"
echo "   npm run db:push"
echo "   npm run db:seed"
echo ""
echo "3. Start development server:"
echo "   npm run dev"
echo ""
echo "For detailed instructions, see SETUP_COMPLETE.md"
echo ""

