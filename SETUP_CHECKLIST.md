# Setup Checklist

Use this checklist to track your setup progress!

## Pre-Setup

- [ ] Node.js 18+ installed
- [ ] npm or yarn installed
- [ ] Code editor ready (VS Code recommended)

## Step 1: Initial Setup

- [ ] Run setup script (`.\setup.ps1` on Windows or `./setup.sh` on Mac/Linux)
- [ ] Or manually: `npm install`
- [ ] `.env` file created
- [ ] NextAuth secret generated

## Step 2: Database Setup

- [ ] PostgreSQL installed locally OR
- [ ] Cloud database account created (Railway/Supabase/Neon)
- [ ] Database created
- [ ] `DATABASE_URL` configured in `.env`
- [ ] Run `npm run db:generate`
- [ ] Run `npm run db:push`
- [ ] Run `npm run db:seed` (optional)

## Step 3: Stripe Setup

- [ ] Stripe account created
- [ ] Test API keys obtained
- [ ] `STRIPE_SECRET_KEY` added to `.env`
- [ ] `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` added to `.env`
- [ ] Webhook configured (for production)
- [ ] `STRIPE_WEBHOOK_SECRET` added to `.env`

## Step 4: Cloudinary Setup

- [ ] Cloudinary account created
- [ ] Cloud name, API key, and API secret obtained
- [ ] `CLOUDINARY_URL` added to `.env`
- [ ] Or individual variables configured

## Step 5: Resend Setup

- [ ] Resend account created
- [ ] API key obtained
- [ ] `RESEND_API_KEY` added to `.env`
- [ ] Domain verified (for production)

## Step 6: Final Configuration

- [ ] `NEXTAUTH_URL` set correctly in `.env`
- [ ] `ADMIN_EMAIL` configured
- [ ] `PLATFORM_FEE_AMOUNT` configured (default: 1000 = $10.00)
- [ ] All environment variables verified

## Step 7: Test the App

- [ ] Run `npm run dev`
- [ ] App starts without errors
- [ ] Can access http://localhost:3000
- [ ] Can sign up
- [ ] Can verify email (check console for link in dev)
- [ ] Can upload ID
- [ ] Can create profile
- [ ] Can search for hosts
- [ ] Can send stay requests

## Optional: Production Setup

- [ ] Production database set up
- [ ] Production environment variables configured
- [ ] Stripe production keys obtained
- [ ] Domain verified in Resend
- [ ] Webhook endpoint configured
- [ ] Deployed to hosting platform (Vercel, etc.)
- [ ] SSL certificate configured
- [ ] Error tracking set up (Sentry, etc.)

## Troubleshooting

If you encounter issues, check:

- [ ] All environment variables are set
- [ ] Database is accessible
- [ ] API keys are correct
- [ ] Services (Stripe, Cloudinary, Resend) are accessible
- [ ] No errors in console
- [ ] Database schema is up to date

## Notes

- Keep your `.env` file secure and never commit it to git
- Use test keys for development
- Switch to production keys only when deploying
- Test all features before going live

---

**Status:** ⬜ Not Started | 🟡 In Progress | ✅ Complete

---

Last updated: _Fill in when complete_

