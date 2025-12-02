# AMLStarter AI Platform

## 🚀 Mission

Build India's first AI-powered AML/KYC learning operating system that replaces certificates with competence.

## 🏗️ Architecture

### Tech Stack

- **Frontend**: Next.js 15 (App Router) + Tailwind CSS + ShadCN UI + Framer Motion
- **Backend**: Node.js + Express + Firebase Firestore
- **Auth**: Firebase Authentication (Email + Google)
- **AI**: OpenAI GPT-5.1 API
- **Payments**: Razorpay Subscriptions
- **Hosting**: Vercel (Frontend) + Firebase (Backend)

### Core Modules

1. AI AML Tutor - Chat-based learning assistant
2. TM Alert Simulator - Transaction monitoring practice
3. CDD/KYC Case Generator - Real-world case studies
4. AI Resume Optimizer - AML/KYC specific resume enhancement
5. Job Matcher - ATS scoring + skill gap analysis
6. Interview Bot - AI-powered mock interviews
7. Study Planner - Personalized 30/60/90 day roadmaps
8. SAR Writer - Suspicious Activity Report generator

## 🔥 Quick Start

### Prerequisites

```bash
Node.js 18+
npm or yarn
Firebase account
OpenAI API key
Razorpay account
```

### Installation

```bash
# Clone repository
cd AMLStarter-AI-Platform

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install

# Setup environment variables
cp .env.example .env
# Add your API keys

# Run development servers
npm run dev
```

### Environment Variables

```
# Frontend (.env.local)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_API_URL=http://localhost:5000

# Backend (.env)
OPENAI_API_KEY=
FIREBASE_SERVICE_ACCOUNT=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
PORT=5000
```

## 📂 Project Structure

```
AMLStarter-AI-Platform/
├── frontend/               # Next.js 15 App
│   ├── app/               # App Router pages
│   ├── components/        # Reusable components
│   ├── lib/              # Utilities + Firebase config
│   └── public/           # Static assets
├── backend/               # Express API Server
│   ├── routes/           # API endpoints
│   ├── services/         # Business logic
│   ├── config/           # Configuration
│   └── middleware/       # Auth, validation
└── docs/                 # Documentation
```

## 🎯 Key Features

- ✅ Real-time AI chat for AML concepts
- ✅ Transaction monitoring simulator with CSV upload
- ✅ AI-generated CDD/KYC case studies
- ✅ Resume optimization with ATS scoring
- ✅ Job description matching algorithm
- ✅ Mock interview practice with AI evaluation
- ✅ Personalized learning roadmaps
- ✅ SAR narrative generation
- ✅ Subscription management
- ✅ User analytics dashboard

## 🔐 Security

- Firebase Authentication with email verification
- API rate limiting
- Input validation and sanitization
- Secure API key management
- CORS configured for production

## 📊 Scalability

- Serverless architecture via Firebase
- Horizontal scaling ready
- Optimized for 50K+ concurrent users
- CDN-ready static assets
- Database indexes optimized

## 💰 Monetization

- Freemium model with 7-day trial
- Three tiers: Starter (₹149), Professional (₹299), Enterprise (₹499)
- Razorpay recurring payments
- Usage-based AI limits per plan

## 🚀 Deployment

### Frontend (Vercel)

```bash
cd frontend
vercel deploy --prod
```

### Backend (Firebase Functions)

```bash
cd backend
firebase deploy --only functions
```

## 📈 Roadmap

- [ ] Mobile app (React Native)
- [ ] Voice-based interview practice
- [ ] Company-specific training modules
- [ ] Integration with job boards
- [ ] Certification program
- [ ] Team collaboration features

## 🤝 Contributing

This is a production system. Contact team before contributing.

## 📄 License

Proprietary - All rights reserved

---

**Built with first principles thinking by the AMLStarter team**
# AIkyc
