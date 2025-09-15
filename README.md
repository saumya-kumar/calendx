# Calendex - Appointment Booking Platform

A production-grade Next.js 14 application for 2-sided appointment booking between Sellers and Buyers, backed by Google Calendar integration.

## 🚀 Features

- **Two-Sided Marketplace**: Sellers can offer their time, Buyers can book appointments
- **Google Calendar Integration**: Seamless sync with Google Calendar
- **Google OAuth Authentication**: Secure login with Google accounts
- **Google Meet Integration**: Automatic video meeting links
- **Real-time Availability**: Check seller availability in real-time
- **Encrypted Token Storage**: Secure storage of refresh tokens
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Type Safety**: Full TypeScript implementation
- **Production Ready**: CI/CD pipeline, error handling, logging

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js with Google Provider
- **Calendar**: Google Calendar API via googleapis
- **Testing**: Vitest, React Testing Library
- **Deployment**: Vercel-ready
- **CI/CD**: GitHub Actions

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18.17.0 or higher
- PostgreSQL database (local or cloud like Neon/Supabase)
- Google Cloud Console project with Calendar API enabled
- Git

## 🏗 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd calendex
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/calendex"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-replace-in-production"

# Google OAuth (from Google Cloud Console)
GOOGLE_CLIENT_ID="your-google-client-id-from-google-console"
GOOGLE_CLIENT_SECRET="your-google-client-secret-from-google-console"

# Encryption (Generate with: openssl rand -base64 32)
ENCRYPTION_KEY="your-32-byte-base64-encryption-key-here"
```

### 4. Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Google Calendar API
   - Google+ API (for OAuth)
4. Create OAuth 2.0 credentials:
   - Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
   - Application type: "Web application"
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
   - For production: `https://yourdomain.com/api/auth/callback/google`
5. Copy Client ID and Client Secret to your `.env.local`

### 5. Database Setup

Generate Prisma client and run migrations:

```bash
npx prisma generate
npx prisma db push
```

For development with seed data:

```bash
npx prisma db seed
```

### 6. Generate Encryption Key

Generate a secure encryption key for storing refresh tokens:

```bash
openssl rand -base64 32
```

Add this to your `ENCRYPTION_KEY` in `.env.local`.

### 7. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
calendex/
├── app/                          # Next.js 14 App Router
│   ├── api/                      # API routes
│   │   ├── auth/[...nextauth]/   # NextAuth configuration
│   │   ├── sellers/              # Seller management APIs
│   │   └── bookings/             # Booking management APIs
│   ├── book/                     # Booking flow pages
│   ├── seller/                   # Seller dashboard
│   ├── appointments/             # Appointments list
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # Reusable React components
│   ├── Button.tsx
│   ├── SellerCard.tsx
│   ├── CalendarGrid.tsx
│   └── Navbar.tsx
├── lib/                          # Utility libraries
│   ├── auth.ts                   # NextAuth configuration
│   ├── db.ts                     # Prisma client
│   ├── google.ts                 # Google Calendar API client
│   ├── crypto.ts                 # Encryption utilities
│   ├── availability.ts           # Availability calculation
│   ├── bookings.ts               # Booking management
│   ├── zod.ts                    # Validation schemas
│   └── logger.ts                 # Logging utilities
├── prisma/
│   └── schema.prisma             # Database schema
├── styles/
│   └── globals.css               # Global styles
└── tests/                        # Test files
```

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checker
npm run test         # Run tests
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Prisma Studio
```

## 🔄 How It Works

### Booking Flow

1. **Seller Setup**:
   - Seller signs in with Google OAuth
   - Grants calendar access (offline access for refresh tokens)
   - Sets up seller profile with availability rules

2. **Buyer Journey**:
   - Buyer browses available sellers
   - Selects a seller and views available time slots
   - Books an appointment for a specific time

3. **Calendar Integration**:
   - System checks seller's Google Calendar for availability
   - Creates calendar events for both seller and buyer
   - Generates Google Meet links automatically
   - Stores booking information in database

### Security Features

- **Encrypted Tokens**: Refresh tokens stored with AES-256-GCM encryption
- **Server-Side Only**: No sensitive tokens exposed to client
- **Input Validation**: All inputs validated with Zod schemas
- **Rate Limiting**: Protection against API abuse
- **CSRF Protection**: Built-in NextAuth CSRF protection

## 🚀 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

The app is configured to work with Vercel out of the box.

### Environment Variables for Production

Make sure to set these in your production environment:

- `DATABASE_URL`: Your production PostgreSQL connection string
- `NEXTAUTH_URL`: Your production domain
- `NEXTAUTH_SECRET`: A secure random string
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: Production OAuth credentials
- `ENCRYPTION_KEY`: Secure encryption key

## 🧪 Testing

Run the test suite:

```bash
npm run test
```

Tests cover:
- Availability calculation logic
- Booking creation and validation
- API route handlers
- Component rendering

## 📝 API Documentation

### Authentication

All API routes (except public ones) require authentication via NextAuth session.

### Key Endpoints

- `GET /api/sellers` - List all sellers with search
- `GET /api/sellers/[id]/availability` - Get seller availability
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - Get user's bookings

### Rate Limiting

API routes are rate-limited to prevent abuse:
- 100 requests per 15 minutes per IP for read operations
- 10 requests per 15 minutes per IP for write operations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Troubleshooting

### Common Issues

1. **"Cannot find module '@prisma/client'"**
   ```bash
   npx prisma generate
   ```

2. **Database connection errors**
   - Check your `DATABASE_URL` in `.env.local`
   - Ensure PostgreSQL is running
   - Run `npx prisma db push`

3. **Google OAuth errors**
   - Verify redirect URIs in Google Cloud Console
   - Check client ID and secret in `.env.local`
   - Ensure Calendar API is enabled

4. **Encryption key errors**
   - Generate a new key: `openssl rand -base64 32`
   - Ensure it's exactly 32 bytes when base64 decoded

### Getting Help

- Check the [Issues](https://github.com/your-repo/issues) page
- Review the [Next.js documentation](https://nextjs.org/docs)
- Check [NextAuth.js documentation](https://next-auth.js.org/)
- Review [Prisma documentation](https://www.prisma.io/docs)

## 🎯 Roadmap

- [ ] Email notifications for bookings
- [ ] SMS reminders
- [ ] Multi-timezone support enhancement
- [ ] Advanced availability rules
- [ ] Payment integration
- [ ] Mobile app
- [ ] Admin dashboard
- [ ] Analytics and reporting

---

Built with ❤️ using Next.js 14, TypeScript, and Google Calendar API.
