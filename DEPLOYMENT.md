# Deployment Guide - SkinGenius

Complete step-by-step guide to deploy SkinGenius to Vercel with Firebase integration.

## Prerequisites Checklist

- [ ] GitHub account
- [ ] Vercel account
- [ ] Firebase account
- [ ] Node.js 18+ installed locally
- [ ] pnpm installed locally

## Step 1: Firebase Setup

### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a new project"
3. Enter project name: "SkinGenius"
4. Accept the default settings and create

### Enable Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click "Email/Password"
3. Enable email/password authentication
4. Click "Save"

### Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Start in **Test mode** (for development)
4. Choose a region (e.g., us-central1)
5. Click "Enable"

### Get Firebase Credentials

1. Go to **Project Settings** (gear icon)
2. Under "Your apps", click "Web" (or create a new web app)
3. Copy the configuration object - you'll need these values:
   - `apiKey` → `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `authDomain` → `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `projectId` → `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `storageBucket` → `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `messagingSenderId` → `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `appId` → `NEXT_PUBLIC_FIREBASE_APP_ID`

## Step 2: Local Development

### Install Dependencies

```bash
pnpm install
```

### Create .env.local

Create a file named `.env.local` in the project root:

```bash
# Firebase Configuration (from Step 1)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=skingenius-....firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=skingenius-...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=skingenius-....appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789...
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc...
```

### Test Locally

```bash
pnpm dev
```

Visit `http://localhost:3000` and test:
1. Landing page loads
2. Sign up creates new user
3. Login works
4. Onboarding form saves data
5. Results page displays recommendations
6. Dashboard loads user data

## Step 3: Push to GitHub

### Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial SkinGenius commit"
```

### Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New repository"
3. Name: `skingenius`
4. Description: "AI-powered skincare recommendation app"
5. Click "Create repository"

### Push Code

```bash
git remote add origin https://github.com/YOUR_USERNAME/skingenius.git
git branch -M main
git push -u origin main
```

## Step 4: Deploy to Vercel

### Connect Repository

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Click "Import Git Repository"
4. Select your `skingenius` repository
5. Click "Import"

### Configure Environment Variables

1. Under "Environment Variables", add all Firebase credentials:
   - Key: `NEXT_PUBLIC_FIREBASE_API_KEY`
   - Value: Your Firebase API key
   - (Repeat for all 6 Firebase environment variables)

2. Make sure to add them for all environments (Production, Preview, Development)

### Deploy

1. Click "Deploy"
2. Wait for build to complete (usually 2-3 minutes)
3. Once complete, you'll see a "Visit" button

### Access Your App

- Production URL: `https://skingenius.vercel.app` (or custom domain)
- Preview deployments created automatically for pull requests
- Check deployment logs if issues occur

## Step 5: Configure Custom Domain (Optional)

1. In Vercel project settings, go to **Domains**
2. Click "Add Domain"
3. Enter your custom domain (e.g., skingenius.com)
4. Follow DNS configuration instructions
5. Wait for DNS propagation (can take 24-48 hours)

## Step 6: Configure Firestore Security Rules (Production)

**Before using in production, update Firestore rules:**

1. Go to Firebase Console → **Firestore Database** → **Rules**
2. Replace default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Users can read/write their own analysis
    match /skinAnalysis/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Users can read their recommendations
    match /recommendations/{userId} {
      allow read: if request.auth.uid == userId;
      allow write: if false; // Only server can write
    }
  }
}
```

3. Click "Publish"

## Monitoring & Maintenance

### Check Deployment Status

1. Go to Vercel project dashboard
2. View deployment history
3. Check build logs for errors

### Monitor Firebase Usage

1. Firebase Console → **Usage and billing**
2. Set budget alerts to avoid surprises
3. Note: Firebase free tier is very generous

### Enable Analytics (Optional)

1. Firebase Console → **Analytics**
2. Click "Enable Google Analytics"
3. Link to Google Analytics account
4. Start tracking user engagement

## Troubleshooting Deployment

### Build Fails with "Module not found"

- Solution: Ensure all imports use correct paths
- Check `.env.local` variables are set correctly
- Clear build cache: `rm -rf .vercel`

### Firebase Authentication Not Working

- Verify `NEXT_PUBLIC_FIREBASE_API_KEY` is correct
- Check Firebase project has Auth enabled
- Ensure email/password sign-in method is active

### Environment Variables Not Loading

- Double-check variable names match exactly (case-sensitive)
- Make sure values don't have extra spaces
- Redeploy after adding/changing variables

### "Firebase app not initialized" Error

- Ensure all 6 Firebase environment variables are set
- Check `lib/firebase.ts` has correct Firebase config
- Verify environment variables are available at runtime

### Slow Performance

- Check Vercel analytics dashboard
- Analyze Firebase database queries
- Consider enabling caching headers in `vercel.json`

## Production Checklist

- [ ] Firebase credentials secured (not in code)
- [ ] Firestore security rules configured
- [ ] Custom domain set up and SSL enabled
- [ ] Error tracking configured (optional)
- [ ] Analytics enabled (optional)
- [ ] Email verification enabled
- [ ] Rate limiting configured
- [ ] GDPR compliance checked
- [ ] Terms of Service and Privacy Policy reviewed
- [ ] Backup strategy planned

## Rollback Deployment

If you need to revert to a previous version:

1. Go to Vercel project → **Deployments**
2. Find the previous deployment you want
3. Click "Redeploy"

## Next Steps

1. **Add Real Product Database**: Replace `lib/products.ts` mock data with API calls
2. **Implement Email Notifications**: Send skin tips to users
3. **Add Payment System**: Monetize with affiliate links or premium features
4. **Mobile App**: Build React Native version
5. **AI Integration**: Use actual ML model for skin analysis
6. **Social Features**: Add community and product reviews

## Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Console](https://console.firebase.google.com)
- [Vercel Dashboard](https://vercel.com/dashboard)

---

Questions? Check the main README.md or visit our GitHub repository.
