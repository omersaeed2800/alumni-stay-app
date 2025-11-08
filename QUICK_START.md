# Quick Start Guide

Follow these steps to get your Stay Over app running quickly!

## 🚀 Quick Setup (5-10 minutes)

### Step 1: Run Setup Script

**Windows (PowerShell):**
```powershell
.\setup.ps1
```

**Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

This will:
- ✅ Check Node.js installation
- ✅ Create `.env` file
- ✅ Generate NextAuth secret
- ✅ Install dependencies

### Step 2: Configure Environment Variables

Edit the `.env` file that was created and fill in your credentials:

#### Required (Minimum to run):
1. **DATABASE_URL** - PostgreSQL connection string
2. **NEXTAUTH_URL** - Your app URL (use `http://localhost:3000` for local)

#### For Full Functionality:
3. **STRIPE_SECRET_KEY** - Get from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
4. **NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY** - Get from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
5. **CLOUDINARY_URL** - Get from [Cloudinary Console](https://console.cloudinary.com)
6. **RESEND_API_KEY** - Get from [Resend](https://resend.com/api-keys)

### Step 3: Set Up Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed universities (optional)
npm run db:seed
```

### Step 4: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📋 Account Setup Checklist

### Database
- [ ] Local PostgreSQL installed OR
- [ ] Cloud database created (Railway/Supabase/Neon)
- [ ] DATABASE_URL configured in `.env`

### Stripe (for payments)
- [ ] Account created at [stripe.com](https://stripe.com)
- [ ] API keys obtained from dashboard
- [ ] Keys added to `.env`
- [ ] Webhook configured (for production)

### Cloudinary (for image uploads)
- [ ] Account created at [cloudinary.com](https://cloudinary.com)
- [ ] Credentials obtained from console
- [ ] CLOUDINARY_URL added to `.env`

### Resend (for emails)
- [ ] Account created at [resend.com](https://resend.com)
- [ ] API key obtained
- [ ] RESEND_API_KEY added to `.env`
- [ ] Domain verified (for production)

---

## 🎯 Minimal Setup (Testing Only)

If you just want to test the app without all services:

1. **Set up database only:**
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/university_stay_network
   NEXTAUTH_SECRET=your-generated-secret
   NEXTAUTH_URL=http://localhost:3000
   NODE_ENV=development
   ```

2. **Run database setup:**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

3. **Start server:**
   ```bash
   npm run dev
   ```

**Note:** Some features won't work without Stripe, Cloudinary, or Resend:
- ❌ Payment processing (Stripe)
- ❌ Image uploads (Cloudinary)
- ❌ Email verification (Resend)

But you can still test:
- ✅ Authentication
- ✅ User profiles
- ✅ Search functionality
- ✅ Stay requests
- ✅ Messaging

---

## 🆘 Need Help?

- **Detailed Setup:** See [SETUP_COMPLETE.md](./SETUP_COMPLETE.md)
- **Original Guide:** See [SETUP.md](./SETUP.md)
- **Issues?** Check the troubleshooting section in SETUP_COMPLETE.md

---

## 🎉 You're Ready!

Once everything is set up:
1. Sign up at `/auth/signup`
2. Verify your email
3. Upload your ID
4. Create your profile
5. Start connecting! 🚀

