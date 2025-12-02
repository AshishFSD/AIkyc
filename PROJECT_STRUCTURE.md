# AMLStarter AI Platform - Complete Project Structure

```
AMLStarter-AI-Platform/
│
├── frontend/                           # Next.js 15 Frontend Application
│   ├── app/                           # App Router (Next.js 15)
│   │   ├── (auth)/                   # Auth group route
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (dashboard)/              # Protected routes group
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── ai-tutor/
│   │   │   │   └── page.tsx
│   │   │   ├── tm-simulator/
│   │   │   │   └── page.tsx
│   │   │   ├── case-generator/
│   │   │   │   └── page.tsx
│   │   │   ├── resume-optimizer/
│   │   │   │   └── page.tsx
│   │   │   ├── job-matcher/
│   │   │   │   └── page.tsx
│   │   │   ├── interview-bot/
│   │   │   │   └── page.tsx
│   │   │   ├── study-planner/
│   │   │   │   └── page.tsx
│   │   │   ├── sar-writer/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── pricing/
│   │   │   └── page.tsx
│   │   ├── api/                      # Next.js API routes (if needed)
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Landing page
│   │   └── globals.css
│   │
│   ├── components/                    # Reusable React Components
│   │   ├── ui/                       # ShadCN UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── badge.tsx
│   │   │   └── ...
│   │   │
│   │   ├── layout/                   # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── DashboardLayout.tsx
│   │   │
│   │   ├── modules/                  # Feature-specific components
│   │   │   ├── ChatInterface.tsx
│   │   │   ├── TMSimulator.tsx
│   │   │   ├── CaseGenerator.tsx
│   │   │   ├── ResumeUploader.tsx
│   │   │   ├── JobMatcher.tsx
│   │   │   ├── InterviewBot.tsx
│   │   │   ├── StudyPlanCard.tsx
│   │   │   └── SARWriter.tsx
│   │   │
│   │   └── shared/                   # Shared components
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       ├── ProtectedRoute.tsx
│   │       └── PricingCard.tsx
│   │
│   ├── lib/                          # Utilities and configurations
│   │   ├── firebase.ts               # Firebase config + initialization
│   │   ├── api.ts                    # API client (axios/fetch wrapper)
│   │   ├── auth.ts                   # Auth helpers
│   │   ├── utils.ts                  # Helper functions
│   │   └── constants.ts              # App constants
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useSubscription.ts
│   │   └── useAI.ts
│   │
│   ├── types/                        # TypeScript types
│   │   ├── user.ts
│   │   ├── subscription.ts
│   │   ├── ai.ts
│   │   └── index.ts
│   │
│   ├── public/                       # Static assets
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── .env.local                    # Environment variables
│   ├── next.config.js                # Next.js configuration
│   ├── tailwind.config.ts            # Tailwind configuration
│   ├── tsconfig.json                 # TypeScript configuration
│   ├── package.json
│   └── components.json               # ShadCN config
│
├── backend/                          # Express.js Backend API
│   ├── src/
│   │   ├── routes/                   # API route handlers
│   │   │   ├── auth.routes.js
│   │   │   ├── tutor.routes.js
│   │   │   ├── tm-simulator.routes.js
│   │   │   ├── case-generator.routes.js
│   │   │   ├── resume.routes.js
│   │   │   ├── job-matcher.routes.js
│   │   │   ├── interview.routes.js
│   │   │   ├── study-plan.routes.js
│   │   │   ├── sar-writer.routes.js
│   │   │   ├── subscription.routes.js
│   │   │   └── index.js
│   │   │
│   │   ├── controllers/              # Business logic
│   │   │   ├── tutorController.js
│   │   │   ├── tmController.js
│   │   │   ├── caseController.js
│   │   │   ├── resumeController.js
│   │   │   ├── jobController.js
│   │   │   ├── interviewController.js
│   │   │   ├── studyController.js
│   │   │   └── sarController.js
│   │   │
│   │   ├── services/                 # External service integrations
│   │   │   ├── openai.service.js     # GPT API wrapper
│   │   │   ├── firebase.service.js   # Firestore operations
│   │   │   └── razorpay.service.js   # Payment processing
│   │   │
│   │   ├── middleware/               # Express middleware
│   │   │   ├── auth.middleware.js
│   │   │   ├── validation.middleware.js
│   │   │   ├── rateLimit.middleware.js
│   │   │   └── error.middleware.js
│   │   │
│   │   ├── config/                   # Configuration files
│   │   │   ├── firebase.config.js
│   │   │   ├── openai.config.js
│   │   │   └── razorpay.config.js
│   │   │
│   │   ├── prompts/                  # GPT prompt templates
│   │   │   ├── tutor.prompts.js
│   │   │   ├── tm.prompts.js
│   │   │   ├── case.prompts.js
│   │   │   ├── resume.prompts.js
│   │   │   ├── interview.prompts.js
│   │   │   └── sar.prompts.js
│   │   │
│   │   ├── utils/                    # Helper functions
│   │   │   ├── logger.js
│   │   │   ├── validators.js
│   │   │   └── parsers.js
│   │   │
│   │   ├── models/                   # Data models (if needed)
│   │   │   ├── User.model.js
│   │   │   └── Session.model.js
│   │   │
│   │   └── app.js                    # Express app setup
│   │
│   ├── .env                          # Backend environment variables
│   ├── .env.example
│   ├── package.json
│   ├── server.js                     # Entry point
│   └── firebase.json                 # Firebase Functions config
│
├── shared/                           # Shared types/constants (monorepo)
│   ├── types/
│   └── constants/
│
├── docs/                             # Documentation
│   ├── API.md                        # API documentation
│   ├── ARCHITECTURE.md               # System architecture
│   ├── DEPLOYMENT.md                 # Deployment guide
│   └── PROMPTS.md                    # GPT prompt engineering docs
│
├── scripts/                          # Utility scripts
│   ├── deploy.sh
│   ├── seed-db.js
│   └── backup.js
│
├── .gitignore
├── .prettierrc
├── .eslintrc.json
├── LICENSE
└── README.md
```

---

## Key Design Decisions

### 1. **Next.js 15 App Router**

- File-based routing with route groups `(auth)` and `(dashboard)`
- Nested layouts for protected routes
- Server components by default for performance

### 2. **Component Architecture**

- ShadCN UI for base components (fully customizable)
- Module-specific components in `components/modules/`
- Reusable UI components in `components/ui/`

### 3. **Backend Structure**

- Separation of concerns: routes → controllers → services
- Dedicated prompt templates for each AI module
- Middleware for auth, validation, rate limiting

### 4. **Firebase Integration**

- Firestore for database (NoSQL, scalable)
- Firebase Auth for authentication
- Can deploy backend as Firebase Functions

### 5. **AI Architecture**

- All GPT interactions go through backend
- Prompt templates stored in `/prompts/`
- Context management for chat history

### 6. **Scalability**

- Stateless backend (horizontal scaling ready)
- CDN-ready frontend (Vercel)
- Database indexes for common queries
- Rate limiting to prevent abuse

---

This structure follows **first principles**:

- **Modularity**: Each feature is isolated
- **Scalability**: Can handle 50K+ users
- **Maintainability**: Clear separation of concerns
- **Security**: Auth middleware on all protected routes
- **Performance**: Server components + API optimization

Let's build this systematically, file by file.
