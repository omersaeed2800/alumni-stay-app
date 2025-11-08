# Setup Guide

## Quick Start

1. **Install Dependencies**
```bash
npm install
```

2. **Set Up Environment Variables**
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
- Database URL (PostgreSQL)
- NextAuth secret (generate with: `openssl rand -base64 32`)
- Stripe keys
- Cloudinary credentials
- Resend API key

3. **Set Up Database**
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed universities (optional)
npm run db:seed
```

4. **Run Development Server**
```bash
npm run dev
```

## Database Setup

### Using Local PostgreSQL
1. Install PostgreSQL
2. Create a database:
```sql
CREATE DATABASE university_stay_network;
```
3. Update `DATABASE_URL` in `.env`

### Using Cloud Database (Recommended for Production)
- **Railway**: Easy PostgreSQL setup
- **Supabase**: Free tier available
- **Neon**: Serverless PostgreSQL

## Stripe Setup

1. Create a Stripe account
2. Get your API keys from the dashboard
3. Set up webhook endpoint:
   - URL: `https://yourdomain.com/api/payments/webhook`
   - Events: `payment_intent.succeeded`, `payment_intent.payment_failed`
4. Add webhook secret to `.env`

## Cloudinary Setup

1. Create a Cloudinary account
2. Get your cloud name, API key, and API secret
3. Add to `.env`:
   ```
   CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
   ```
   Or use individual variables:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

## Resend Setup (Email)

1. Create a Resend account
2. Get your API key
3. Add to `.env`: `RESEND_API_KEY=re_...`

## First Admin User

To create your first admin user:
1. Sign up with your university email
2. Verify your email
3. Upload your ID
4. Manually approve your ID in the database or admin panel

## Testing

1. Create a test user with a university email
2. Verify email (check console for verification link in development)
3. Upload ID image
4. Approve ID in admin panel
5. Create profile
6. Test search and requests

## Production Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

### Database Migrations
```bash
npm run db:migrate
```

### Environment Variables
Make sure all production environment variables are set in your hosting platform.

## Common Issues

### Database Connection Error
- Check `DATABASE_URL` format
- Ensure database is accessible
- Check firewall settings

### Stripe Webhook Not Working
- Verify webhook URL is correct
- Check webhook secret matches
- Ensure HTTPS is enabled (required for webhooks)

### Cloudinary Upload Failing
- Verify credentials
- Check file size limits (max 5MB)
- Ensure image file types only

### Email Not Sending
- Check Resend API key
- Verify sender email is verified in Resend
- Check spam folder

## Next Steps

1. Customize UI/styling
2. Add more universities to database
3. Set up monitoring and analytics
4. Configure email templates
5. Add more security features
6. Set up error tracking (Sentry, etc.)

