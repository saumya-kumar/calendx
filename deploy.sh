#!/bin/bash

# Calendex Deployment Script for Vercel

echo "🚀 Deploying Calendex to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm i -g vercel
fi

# Build and deploy
echo "📦 Building and deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo ""
echo "📋 Next Steps:"
echo "1. Update your Google OAuth redirect URIs with the new Vercel URL"
echo "2. Update NEXTAUTH_URL environment variable in Vercel dashboard"
echo "3. Test the production deployment"
echo ""
echo "🔗 Configure environment variables at: https://vercel.com/dashboard"
