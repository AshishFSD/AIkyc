# Installation & Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** version 18 or higher
- **npm** version 9 or higher
- **Git** (optional, for version control)

## Required Services

You'll need accounts and API keys for:

1. **Firebase** (Authentication, Firestore Database)
2. **OpenAI** (GPT API for AI features)
3. **Razorpay** (Payment gateway for subscriptions)

---

## Step 1: Firebase Setup

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `amlstarter-ai-platform`
4. Disable Google Analytics (optional)
5. Click "Create Project"

### 1.2 Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** provider
3. Enable **Google** provider (optional)

### 1.3 Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Choose "Start in production mode"
4. Select location (e.g., `asia-south1` for India)

### 1.4 Get Web App Credentials

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click the web icon (`</>`)
4. Register app with nickname: "AMLStarter Web"
5. Copy the `firebaseConfig` object values

### 1.5 Generate Service Account Key

1. Go to **Project Settings** > **Service Accounts**
2. Click "Generate new private key"
3. Download the JSON file
4. Extract these values:
   - `project_id`
   - `private_key`
   - `client_email`

---

## Step 2: OpenAI Setup

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Go to **API Keys** section
4. Click "Create new secret key"
5. Name it: `AMLStarter Backend`
6. Copy the API key (starts with `sk-proj-...`)

---

## Step 3: Razorpay Setup

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign up for a Test account
3. Go to **Settings** > **API Keys**
4. Copy **Key ID** and **Key Secret** from Test Mode
5. Go to **Settings** > **Webhooks**
6. Add webhook URL: `https://your-backend-url/api/subscription/webhook`
7. Select events: `subscription.charged`, `subscription.cancelled`
8. Copy the **Webhook Secret**

---

## Step 4: Backend Installation

### 4.1 Navigate to backend folder

```bash
cd backend
```

### 4.2 Install dependencies

```bash
npm install
```

### 4.3 Create environment file

```bash
cp .env.example .env
```

### 4.4 Edit `.env` file with your credentials

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your_project_id_here
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project_id.iam.gserviceaccount.com

# OpenAI API
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_MODEL=gpt-4-turbo-preview

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxx

# CORS
ALLOWED_ORIGINS=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Logging
LOG_LEVEL=info

# File Upload
MAX_FILE_SIZE=10485760
```

### 4.5 Start backend server

```bash
npm run dev
```

**Expected output:**

```
🚀 Server running on port 5000
📍 Environment: development
🔗 API URL: http://localhost:5000/api
```

---

## Step 5: Frontend Installation

### 5.1 Open new terminal and navigate to frontend

```bash
cd frontend
```

### 5.2 Install dependencies

```bash
npm install
```

**Note:** This will take 2-3 minutes as it installs all React, Next.js, and UI dependencies.

### 5.3 Create environment file

```bash
cp .env.local.example .env.local
```

### 5.4 Edit `.env.local` with Firebase Web credentials

```bash
# Frontend Environment Variables
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Razorpay (Public Key)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx

# Environment
NEXT_PUBLIC_ENV=development
```

### 5.5 Start frontend development server

```bash
npm run dev
```

**Expected output:**

```
  ▲ Next.js 15.0.0
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

✓ Ready in 2.3s
```

---

## Step 6: Verify Installation

### 6.1 Check Backend Health

Open browser and visit: `http://localhost:5000/health`

**Expected response:**

```json
{
  "status": "OK",
  "timestamp": "2024-12-XX...",
  "uptime": 10.234,
  "environment": "development"
}
```

### 6.2 Check Frontend

Open browser and visit: `http://localhost:3000`

You should see the landing page with:

- Header with "AMLStarter AI" logo
- Hero section: "The AML/KYC Operating System"
- 8 AI Tools grid
- Pricing section

---

## Step 7: Test User Registration

### 7.1 Create test user

1. Click "Login" button in header
2. Navigate to registration page
3. Enter test credentials:
   - Email: `test@example.com`
   - Password: `Test@1234`
   - Display Name: `Test User`
4. Click "Register"

### 7.2 Verify in Firebase Console

1. Go to Firebase Console > **Authentication**
2. You should see the new user listed

---

## Step 8: Install ShadCN UI Components (Optional)

If you want to add more UI components:

```bash
cd frontend
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add input
```

---

## Troubleshooting

### Backend won't start

- **Error:** `Cannot find module`
  - Solution: Run `npm install` again in backend folder
- **Error:** `Firebase Admin credentials invalid`

  - Solution: Check that `FIREBASE_PRIVATE_KEY` is properly formatted with `\n` for line breaks

- **Error:** `OpenAI API key invalid`
  - Solution: Verify API key starts with `sk-proj-` and has no extra spaces

### Frontend won't start

- **Error:** `Module not found: Can't resolve 'next'`
  - Solution: Run `npm install` again in frontend folder
- **Error:** `Firebase config invalid`
  - Solution: Check all `NEXT_PUBLIC_FIREBASE_*` variables are set in `.env.local`

### Port already in use

- **Error:** `EADDRINUSE: address already in use :::3000`
  - Solution: Kill process using port:

    ```bash
    # macOS/Linux
    lsof -ti:3000 | xargs kill -9

    # Or use different port
    PORT=3001 npm run dev
    ```

---

## Next Steps

1. **Complete remaining modules**: The AI Tutor is fully functional. Continue building:

   - TM Simulator
   - Case Generator
   - Resume Optimizer
   - Job Matcher
   - Interview Bot
   - Study Planner
   - SAR Writer

2. **Add authentication pages**: Create login/register UI components

3. **Build dashboard**: Create protected dashboard route with module cards

4. **Test API endpoints**: Use Postman or Thunder Client to test each API route

5. **Deploy to production**: Follow deployment guide for Vercel (frontend) and Firebase Functions (backend)

---

## Useful Commands

### Backend

```bash
npm run dev          # Start development server
npm start            # Start production server
npm test             # Run tests
npm run lint         # Run ESLint
```

### Frontend

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [Razorpay Integration Guide](https://razorpay.com/docs/)
- [ShadCN UI Components](https://ui.shadcn.com/)

---

**Need Help?** Check the logs:

- Backend logs: `backend/logs/combined.log`
- Frontend logs: Browser console (F12)
