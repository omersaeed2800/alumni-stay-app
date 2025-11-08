# University Stay Network

A favor-based accommodation platform connecting university students and alumni. Students and alumni can offer or request stays through a messaging-based system, with university verification and gender-specific matching for security.

## Features

- **University Email Verification**: Sign up with university email and verify your account
- **ID Verification**: Upload university ID for manual admin approval
- **Gender-Specific Matching**: Enforce same-gender matching for safety
- **Stay Requests**: Send stay requests to hosts (no formal booking system)
- **Messaging**: Communicate with hosts/guests after request acceptance
- **Payment Integration**: Platform fee charged per confirmed stay via Stripe
- **Admin Panel**: Review ID verifications and manage universities

## Tech Stack

- **Frontend**: Next.js 14+ (React) with TypeScript
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v4
- **Payments**: Stripe
- **File Storage**: Cloudinary (for ID uploads)
- **Email**: Resend
- **Styling**: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Stripe account (for payments)
- Cloudinary account (for file storage)
- Resend account (for emails)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd university-stay-network
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_SECRET`: Generate a random string
- `NEXTAUTH_URL`: Your app URL (e.g., http://localhost:3000)
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
- `CLOUDINARY_URL`: Cloudinary connection string
- `RESEND_API_KEY`: Resend API key
- `ADMIN_EMAIL`: Admin email for notifications
- `PLATFORM_FEE_AMOUNT`: Platform fee in cents (e.g., 1000 for $10.00)

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Seed initial data (optional):
```bash
# Create some universities
# You can use Prisma Studio or create a seed script
npx prisma studio
```

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

- **User**: User accounts with email verification
- **University**: Registered universities with domains
- **Profile**: User profiles with location and availability
- **IDVerification**: ID uploads and verification status
- **StayRequest**: Stay requests between guests and hosts
- **Message**: Messages within stay request threads
- **Transaction**: Payment transactions

## API Routes

- `/api/auth/*` - Authentication
- `/api/users` - User management
- `/api/verification` - ID verification
- `/api/profile` - Profile management
- `/api/search` - Host search
- `/api/requests` - Stay requests
- `/api/messages` - Messaging
- `/api/payments` - Stripe payments
- `/api/admin/*` - Admin operations

## Security Features

- Gender-specific matching enforced on backend
- University email domain verification
- Manual ID verification process
- Secure file uploads
- Protected API routes
- Input validation and sanitization

## Deployment

1. Set up a PostgreSQL database (e.g., Railway, Supabase, or Neon)
2. Deploy to Vercel or your preferred platform
3. Configure environment variables
4. Set up Stripe webhook endpoint
5. Run database migrations

## License

MIT

