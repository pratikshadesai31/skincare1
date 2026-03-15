# SkinGenius - AI-Powered Skincare Recommendation App

A modern, full-stack web application that provides personalized skincare recommendations based on AI-powered skin analysis. Built with Next.js 16, Firebase, Framer Motion, and Tailwind CSS.

## Features

- **User Authentication**: Secure email/password authentication with Firebase
- **Multi-Step Onboarding**: Comprehensive skin analysis questionnaire
- **AI Recommendations**: Personalized skincare product recommendations
- **User Dashboard**: Track skin analysis history and profile
- **Smooth Animations**: Framer Motion animations for engaging UX
- **Responsive Design**: Mobile-first, beautiful design with Tailwind CSS
- **Beauty Color Palette**: Soft pink, sage green, and peach aesthetic

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, Framer Motion
- **Backend**: Firebase (Auth + Firestore)
- **Forms**: React Hook Form, Zod validation
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+ and pnpm
- Firebase account (free tier available)
- Vercel account (optional, for deployment)

## Local Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd skingenius
pnpm install
```

### 2. Firebase Configuration

1. Create a Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)
2. Enable Email/Password authentication in Firebase Console → Authentication → Sign-in method
3. Create a Firestore database in test mode (or configure RLS as needed)
4. Get your Firebase credentials from Project Settings

### 3. Environment Variables

Create a `.env.local` file in the project root with your Firebase credentials:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**Note**: These are public keys (NEXT_PUBLIC prefix) and safe to expose in the frontend.

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
skingenius/
├── app/                          # Next.js app router
│   ├── page.tsx                 # Landing page
│   ├── layout.tsx               # Root layout with providers
│   ├── globals.css              # Global styles & design tokens
│   ├── auth/
│   │   ├── login/page.tsx       # Login page
│   │   └── signup/page.tsx      # Sign-up page
│   ├── onboarding/page.tsx      # Multi-step skin analysis
│   ├── results/page.tsx         # Recommendations page
│   └── dashboard/page.tsx       # User dashboard
├── components/
│   ├── providers/auth-provider.tsx   # Auth context provider
│   ├── auth/auth-form.tsx            # Reusable auth form
│   ├── onboarding/                   # Step components
│   ├── products/product-card.tsx     # Product display
│   └── layout/
│       ├── header.tsx                # Navigation header
│       └── animated-layout.tsx       # Animation wrapper
├── lib/
│   ├── firebase.ts              # Firebase initialization
│   ├── auth-service.ts          # Authentication logic
│   ├── onboarding-service.ts    # Skin analysis storage
│   ├── products.ts              # Product recommendations
│   ├── animations.ts            # Framer Motion variants
│   └── utils.ts                 # Utility functions
├── hooks/
│   └── use-auth.ts              # Authentication hook
└── public/                       # Static assets
```

## User Flow

1. **Landing Page** (`/`) - Introduction and CTA
2. **Authentication** (`/auth/login`, `/auth/signup`) - User registration/login
3. **Onboarding** (`/onboarding`) - 5-step skin analysis questionnaire
   - Gender selection
   - Skin type identification
   - Skin concerns (multi-select)
   - Skin condition
   - Lifestyle & environment
4. **Results** (`/results`) - Personalized product recommendations
5. **Dashboard** (`/dashboard`) - Profile and analysis history

## Key Components

### AuthProvider
Manages Firebase authentication state globally using React Context. Provides user object and loading state to all components.

### AnimatedLayout
Wraps pages with smooth entrance animations using Framer Motion. Includes staggered child animations and page transitions.

### OnboardingFlow
Multi-step form that:
- Collects comprehensive skin data
- Saves to Firestore per user
- Generates recommendations based on analysis
- Redirects to results page

### ProductRecommendation
Algorithm that matches products to user profile:
- Considers skin type, concerns, condition
- Filters by budget and climate preferences
- Returns 6-12 tailored recommendations

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Click "New Project" and import your GitHub repository
3. Add environment variables (Firebase credentials)
4. Click "Deploy"

### 3. Configure Custom Domain (Optional)

1. In Vercel project settings, add your custom domain
2. Update DNS records as per Vercel instructions

## Design System

### Color Palette

- **Primary (Soft Pink)**: `oklch(0.7 0.15 320)` - Primary actions and brand
- **Secondary (Sage Green)**: `oklch(0.72 0.08 145)` - Supporting actions
- **Accent (Warm Peach)**: `oklch(0.75 0.12 40)` - Highlights
- **Neutrals**: Soft beige backgrounds and grays

All colors are defined as CSS variables in `globals.css` for easy theming.

### Typography

- **Headings**: Geist font family
- **Body**: Geist font family
- **Line Height**: 1.4-1.6 for readability

### Animations

Framer Motion animations include:
- Page transitions (fade + slide)
- Container stagger effects
- Card hover animations
- Button interactions
- Loading spinners

## Authentication Flow

1. User submits email/password on signup form
2. Firebase creates user account with email verification (optional)
3. User data stored in Firestore
4. Session maintained via Firebase SDK
5. Auth state persists across browser sessions
6. Logout clears Firebase session

## Data Storage

### Firestore Collections

- **users**: User profiles and metadata
- **skinAnalysis**: User skin analysis responses
- **recommendations**: Cached product recommendations per user

### Product Data

Products are stored in `lib/products.ts` as mock/sample data. Can be replaced with API calls to external product database.

## Security Considerations

- All Firebase keys prefixed with `NEXT_PUBLIC_` are intentionally public
- Firestore rules should be configured for production
- Password validation done client-side and by Firebase
- Sensitive data never logged to console in production

## Troubleshooting

### Firebase Connection Issues
- Verify all environment variables are set correctly
- Check Firebase project has Auth and Firestore enabled
- Ensure Firestore rules allow read/write for authenticated users

### Authentication Errors
- Check email format validation
- Verify password meets Firebase requirements (min 6 chars)
- Clear browser cookies if stuck in auth state

### Build Issues
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && pnpm install`
- Check TypeScript types: `pnpm type-check`

## Contributing

This is a demo app. Feel free to fork and extend with:
- Real product API integration
- AI-powered recommendations
- Social features
- Payment integration
- Mobile app

## License

MIT - Feel free to use for personal or commercial projects.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Firebase documentation
3. Open an issue on GitHub

---

Built with ❤️ using Next.js, Firebase, and Framer Motion.
