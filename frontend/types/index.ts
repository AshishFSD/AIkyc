// User Types
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  subscription?: Subscription;
  usageStats?: UsageStats;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  emailNotifications: boolean;
  weeklyDigest: boolean;
  theme: 'light' | 'dark';
}

// Subscription Types
export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  planName: string;
  status: 'active' | 'canceled' | 'expired' | 'trial';
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  razorpaySubscriptionId?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceMonthly: number;
  features: string[];
  aiCredits: number | 'unlimited';
  popular?: boolean;
}

// Usage Statistics
export interface UsageStats {
  userId: string;
  aiTutorMessages: number;
  tmSimulations: number;
  casesGenerated: number;
  resumesOptimized: number;
  jobsMatched: number;
  interviewSessions: number;
  studyPlansCreated: number;
  sarsGenerated: number;
  totalAICreditsUsed: number;
  lastActivityDate: Date;
}

// AI Tutor Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// TM Simulator Types
export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  amount: number;
  currency: string;
  type: 'credit' | 'debit';
  description: string;
  counterparty?: string;
  location?: string;
}

export interface Alert {
  id: string;
  userId: string;
  transactionId: string;
  alertType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  recommendations: string[];
  createdAt: Date;
  status: 'pending' | 'reviewed' | 'escalated' | 'closed';
}

export interface TMSimulation {
  id: string;
  userId: string;
  name: string;
  transactions: Transaction[];
  alerts: Alert[];
  createdAt: Date;
}

// Case Generator Types
export interface ComplianceCase {
  id: string;
  userId: string;
  title: string;
  caseType: 'money_laundering' | 'kyc_breach' | 'sanctions' | 'fraud' | 'other';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  jurisdiction: string;
  scenario: string;
  questions: CaseQuestion[];
  aiGeneratedSolution?: string;
  createdAt: Date;
}

export interface CaseQuestion {
  question: string;
  type: 'multiple_choice' | 'short_answer' | 'essay';
  options?: string[];
  correctAnswer?: string;
}

// Resume Optimizer Types
export interface Resume {
  id: string;
  userId: string;
  fileName: string;
  fileUrl: string;
  targetRole: string;
  analysis?: ResumeAnalysis;
  createdAt: Date;
}

export interface ResumeAnalysis {
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  keywordMatch: {
    matched: string[];
    missing: string[];
  };
  optimizedVersion?: string;
}

// Job Matcher Types
export interface JobMatch {
  id: string;
  userId: string;
  jobTitle: string;
  jobDescription: string;
  company?: string;
  matchScore: number;
  skillGaps: string[];
  recommendations: string[];
  createdAt: Date;
}

// Interview Bot Types
export interface InterviewSession {
  id: string;
  userId: string;
  role: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: InterviewQuestion[];
  currentQuestionIndex: number;
  status: 'in_progress' | 'completed';
  overallScore?: number;
  feedback?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  userAnswer?: string;
  aiEvaluation?: {
    score: number;
    feedback: string;
    suggestedAnswer: string;
  };
  askedAt: Date;
  answeredAt?: Date;
}

// Study Planner Types
export interface StudyPlan {
  id: string;
  userId: string;
  title: string;
  currentLevel: 'beginner' | 'intermediate' | 'advanced';
  targetRole: string;
  timelineWeeks: number;
  weeklyPlan: WeeklyPlan[];
  progress: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface WeeklyPlan {
  week: number;
  topics: string[];
  resources: string[];
  tasks: Task[];
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  completed: boolean;
  completedAt?: Date;
}

// SAR Writer Types
export interface SAR {
  id: string;
  userId: string;
  reportNumber: string;
  customerName: string;
  customerInfo: CustomerInfo;
  suspiciousBehavior: string;
  transactionDetails: TransactionSummary;
  narrative: string;
  filingDate: Date;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomerInfo {
  name: string;
  customerId: string;
  accountNumber: string;
  dateOfBirth?: string;
  address?: string;
  occupation?: string;
  riskRating: 'low' | 'medium' | 'high';
}

export interface TransactionSummary {
  totalAmount: number;
  currency: string;
  numberOfTransactions: number;
  dateRange: {
    from: Date;
    to: Date;
  };
  unusualPatterns: string[];
}

// API Response Types
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  displayName: string;
}

export interface ForgotPasswordFormData {
  email: string;
}

// Payment Types
export interface PaymentOrder {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
}

export interface PaymentVerification {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
