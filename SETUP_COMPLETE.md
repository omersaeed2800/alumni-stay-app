# Complete Setup Guide for Stay Over App

This guide will walk you through setting up your Stay Over app step by step.

## Prerequisites

Before starting, make sure you have:
- ✅ Node.js 18+ installed ([Download](https://nodejs.org/))
- ✅ npm or yarn installed
- ✅ PostgreSQL database (local or cloud)
- ✅ Accounts for: Stripe, Cloudinary, Resend

---

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages.

---

## Step 2: Create Environment Variables File

Create a `.env` file in the root of your project (same directory as `package.json`).

### On Windows (PowerShell):
```powershell
New-Item -Path .env -ItemType File
```

### On Mac/Linux:
```bash
touch .env
```

### Copy this template into your `.env` file:

```env
# Database
# PostgreSQL connection string
# Format: postgresql://user:password@host:port/database
# For local: postgresql://postgres:password@localhost:5432/university_stay_network
# For cloud providers (Railway, Supabase, Neon): use the connection string from your provider
DATABASE_URL=postgresql://user:password@localhost:5432/university_stay_network

# NextAuth Configuration
# Generate a secret: openssl rand -base64 32
# Or use: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string
NEXTAUTH_URL=http://localhost:3000

# Stripe Configuration
# Get these from: https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Platform Fee (in cents, e.g., 1000 = $10.00)
PLATFORM_FEE_AMOUNT=1000

# Cloudinary Configuration
# Option 1: Use CLOUDINARY_URL (recommended)
# Format: cloudinary://api_key:api_secret@cloud_name
# Get from: https://cloudinary.com/console
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name

# Option 2: Use individual variables (alternative)
# CLOUDINARY_CLOUD_NAME=your_cloud_name
# CLOUDINARY_API_KEY=your_api_key
# CLOUDINARY_API_SECRET=your_api_secret

# Resend Configuration (Email Service)
# Get from: https://resend.com/api-keys
RESEND_API_KEY=re_your_resend_api_key

# Admin Configuration
# Email address for admin notifications
ADMIN_EMAIL=admin@example.com

# Node Environment
NODE_ENV=development
```

---

## Step 3: Set Up Database

### Option A: Local PostgreSQL

1. **Install PostgreSQL** (if not already installed)
   - Windows: [Download](https://www.postgresql.org/download/windows/)
   - Mac: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`

2. **Create a database:**
   ```sql
   CREATE DATABASE university_stay_network;
   ```

3. **Update DATABASE_URL in `.env`:**
   ```env
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/university_stay_network
   ```
   Replace `your_password` with your PostgreSQL password.

### Option B: Cloud Database (Recommended for beginners)

**Railway** (Easiest):
1. Go to [railway.app](https://railway.app)
2. Create account and new project
3. Add PostgreSQL database
4. Copy the connection string to `DATABASE_URL`

**Supabase** (Free tier available):
1. Go to [supabase.com](https://supabase.com)
2. Create account and new project
3. Go to Settings > Database
4. Copy the connection string to `DATABASE_URL`

**Neon** (Serverless PostgreSQL):
1. Go to [neon.tech](https://neon.tech)
2. Create account and new project
3. Copy the connection string to `DATABASE_URL`

---

## Step 4: Generate NextAuth Secret

Run this command to generate a secure secret:

### On Windows (PowerShell):
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### On Mac/Linux:
```bash
openssl rand -base64 32
```

Copy the output and paste it into your `.env` file as `NEXTAUTH_SECRET`.

---

## Step 5: Set Up Stripe

1. **Create a Stripe account:** [stripe.com](https://stripe.com)

2. **Get your API keys:**
   - Go to [Dashboard > Developers > API keys](https://dashboard.stripe.com/apikeys)
   - Copy your **Publishable key** (starts with `pk_test_`)
   - Copy your **Secret key** (starts with `sk_test_`)
   - Add them to your `.env` file

3. **Set up webhook (for production):**
   - Go to [Dashboard > Developers > Webhooks](https://dashboard.stripe.com/webhooks)
   - Click "Add endpoint"
   - URL: `https://yourdomain.com/api/payments/webhook`
   - Events to listen to: `payment_intent.succeeded`, `payment_intent.payment_failed`
   - Copy the webhook secret (starts with `whsec_`) to `STRIPE_WEBHOOK_SECRET`
   - **Note:** For local development, you can use Stripe CLI (see below)

### Stripe CLI for Local Development (Optional)

1. **Install Stripe CLI:** [stripe.com/docs/stripe-cli](https://stripe.com/docs/stripe-cli)
2. **Login:**
   ```bash
   stripe login
   ```
3. **Forward webhooks to local server:**
   ```bash
   stripe listen --forward-to localhost:3000/api/payments/webhook
   ```
4. Copy the webhook secret from the output to `STRIPE_WEBHOOK_SECRET`

---

## Step 6: Set Up Cloudinary

1. **Create a Cloudinary account:** [cloudinary.com](https://cloudinary.com) (Free tier available)

2. **Get your credentials:**
   - Go to [Dashboard](https://console.cloudinary.com)
   - Copy your **Cloud name**, **API Key**, and **API Secret**

3. **Add to `.env` file:**
   ```env
   CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
   ```
   Or use individual variables:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

---

## Step 7: Set Up Resend (Email Service)

1. **Create a Resend account:** [resend.com](https://resend.com)

2. **Get your API key:**
   - Go to [API Keys](https://resend.com/api-keys)
   - Create a new API key
   - Copy it (starts with `re_`)

3. **Add to `.env` file:**
   ```env
   RESEND_API_KEY=re_your_api_key_here
   ```

4. **Verify your domain (for production):**
   - Go to [Domains](https://resend.com/domains)
   - Add and verify your domain
   - Update the `from` email in `lib/email.ts` to use your verified domain

---

## Step 8: Initialize Database

Run these commands in order:

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed initial universities (optional but recommended)
npm run db:seed
```

---

## Step 9: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Step 10: Create Your First Admin User

1. **Sign up** with your university email at `/auth/signup`
2. **Verify your email** (check console for verification link in development)
3. **Upload your ID** image
4. **Manually approve your ID:**
   - Option A: Use Prisma Studio
     ```bash
     npm run db:studio
     ```
     - Go to `IDVerification` table
     - Find your record and set `status` to `"approved"` and `idVerified` in User to `true`
   
   - Option B: Use the admin panel at `/admin/verifications` (if you have admin access)

5. **Create your profile** at `/dashboard/profile`

---

## Troubleshooting

### Database Connection Error
- ✅ Check `DATABASE_URL` format is correct
- ✅ Ensure database is running (for local)
- ✅ Check firewall settings (for cloud)
- ✅ Verify credentials are correct

### Stripe Errors
- ✅ Verify API keys are correct (test keys for development)
- ✅ Check webhook secret matches (if using webhooks)
- ✅ Ensure HTTPS is enabled for webhooks in production

### Cloudinary Upload Failing
- ✅ Verify credentials are correct
- ✅ Check file size limits (max 5MB)
- ✅ Ensure only image file types are uploaded

### Email Not Sending
- ✅ Check Resend API key is correct
- ✅ Verify sender email is verified in Resend (for production)
- ✅ Check spam folder
- ✅ In development, check console for verification links

### Prisma Errors
- ✅ Run `npm run db:generate` after schema changes
- ✅ Run `npm run db:push` to sync schema
- ✅ Check database connection

---

## Next Steps

1. ✅ Customize UI/styling
2. ✅ Add more universities to database
3. ✅ Set up monitoring and analytics
4. ✅ Configure email templates
5. ✅ Add more security features
6. ✅ Set up error tracking (Sentry, etc.)

---

## Quick Command Reference

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Run database migrations
npm run db:migrate

# Seed database
npm run db:seed

# Open Prisma Studio (database GUI)
npm run db:studio

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Need Help?

If you encounter any issues:
1. Check the troubleshooting section above
2. Review error messages in the console
3. Check that all environment variables are set correctly
4. Verify all services (database, Stripe, Cloudinary, Resend) are accessible

Happy coding! 🚀

