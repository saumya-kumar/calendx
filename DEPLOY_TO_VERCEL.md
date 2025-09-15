# 🚀 CALENDEX - VERCEL DEPLOYMENT GUIDE

## Quick Deploy to Vercel (saumyakumaar@gmail.com)

### Step 1: Go to Vercel Dashboard
1. Visit: https://vercel.com/dashboard
2. Sign in with: **saumyakumaar@gmail.com**
3. Click "Add New Project"

### Step 2: Connect Repository
1. If this code is in GitHub:
   - Import from GitHub
   - Select this repository
2. If not in GitHub:
   - Upload the entire `calendex` folder as a ZIP

### Step 3: Configure Project
- **Framework Preset**: Next.js
- **Root Directory**: `./` (keep default)
- **Build Command**: `npm run build` (auto-detected)
- **Install Command**: `npm install` (auto-detected)

### Step 4: Add Environment Variables
In Vercel dashboard, add these environment variables:

```bash
# Database (Get from Vercel Postgres or external provider)
DATABASE_URL=postgresql://username:password@host:port/database

# NextAuth Configuration  
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=your-random-secret-here

# Google OAuth (From Google Cloud Console)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Encryption Key (Generate 32 characters)
ENCRYPTION_KEY=your-32-character-encryption-key
```

### Step 5: Deploy!
Click "Deploy" - Vercel will:
1. Install dependencies
2. Build the Next.js app
3. Deploy to production URL

## 🔧 Setting Up Services

### Database (Vercel Postgres)
1. In Vercel dashboard → Storage → Create Database
2. Choose Postgres → Copy connection string
3. Use as `DATABASE_URL`

### Google OAuth Setup
1. Go to: https://console.cloud.google.com
2. Create new project → Enable Google Calendar API
3. Create OAuth 2.0 credentials
4. Add redirect URI: `https://your-app.vercel.app/api/auth/callback/google`
5. Copy Client ID and Secret

### Generate Secrets
```bash
# For NEXTAUTH_SECRET (run in terminal):
openssl rand -base64 32

# For ENCRYPTION_KEY (32 characters):
openssl rand -hex 16
```

## 🎯 Post-Deploy Testing

Once deployed, test these flows:
1. **Homepage**: Visit your Vercel URL
2. **Sign In**: Click "Sign in with Google"
3. **Seller Flow**: Set up seller profile → Connect calendar
4. **Buyer Flow**: Browse sellers → Book appointment
5. **Calendar Check**: Verify events appear in Google Calendar

## 📝 Expected URLs
- **Production**: `https://your-app-name.vercel.app`
- **Seller Dashboard**: `/seller`
- **Book Appointment**: `/book/[sellerId]`
- **View Appointments**: `/appointments`

## 🚨 If Deployment Fails
Common issues and fixes:
1. **Build Error**: Check environment variables are set
2. **Database Error**: Ensure DATABASE_URL is correct
3. **Auth Error**: Verify Google OAuth redirect URIs

**The app is ready - just need to deploy with proper environment variables!** 🎉

## Alternative: Deploy from CLI
If you prefer command line:
```bash
# Install Vercel CLI
npm i -g vercel

# Login and deploy
vercel login
vercel --prod
```