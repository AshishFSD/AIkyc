import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';
import { auth } from './firebase';

/**
 * API client configuration
 * Handles authentication, interceptors, and error handling
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token to all requests
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const user = auth.currentUser;
      if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      if (status === 401) {
        // Unauthorized - redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }

      if (status === 429) {
        // Rate limit exceeded
        console.error('Rate limit exceeded. Please try again later.');
      }

      // Return error data for component handling
      return Promise.reject(data);
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server');
      return Promise.reject({ message: 'Network error. Please check your connection.' });
    } else {
      // Request setup error
      console.error('Error setting up request:', error.message);
      return Promise.reject({ message: error.message });
    }
  }
);

/**
 * Generic API request wrapper with error handling
 */
async function request<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await apiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw error;
  }
}

// ========== AI TUTOR API ==========
export const aiTutorAPI = {
  sendMessage: (message: string, conversationId?: string) =>
    request({
      method: 'POST',
      url: '/ai-tutor/chat',
      data: { message, conversationId },
    }),

  getConversations: () =>
    request({
      method: 'GET',
      url: '/ai-tutor/conversations',
    }),

  getConversation: (conversationId: string) =>
    request({
      method: 'GET',
      url: `/ai-tutor/conversations/${conversationId}`,
    }),
};

// ========== TM SIMULATOR API ==========
export const tmSimulatorAPI = {
  uploadCSV: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return request({
      method: 'POST',
      url: '/tm-simulator/upload',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  analyzeTransactions: (transactions: any[]) =>
    request({
      method: 'POST',
      url: '/tm-simulator/analyze',
      data: { transactions },
    }),

  getAlerts: () =>
    request({
      method: 'GET',
      url: '/tm-simulator/alerts',
    }),
};

// ========== CASE GENERATOR API ==========
export const caseGeneratorAPI = {
  generateCase: (params: {
    caseType: string;
    difficulty: string;
    jurisdiction: string;
    customInstructions?: string;
  }) =>
    request({
      method: 'POST',
      url: '/case-generator/generate',
      data: params,
    }),

  getCases: () =>
    request({
      method: 'GET',
      url: '/case-generator/cases',
    }),

  getCase: (caseId: string) =>
    request({
      method: 'GET',
      url: `/case-generator/cases/${caseId}`,
    }),
};

// ========== RESUME OPTIMIZER API ==========
export const resumeOptimizerAPI = {
  uploadResume: (file: File, targetRole: string) => {
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('targetRole', targetRole);
    return request({
      method: 'POST',
      url: '/resume-optimizer/upload',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  analyzeResume: (resumeId: string) =>
    request({
      method: 'POST',
      url: `/resume-optimizer/analyze/${resumeId}`,
    }),

  getResumes: () =>
    request({
      method: 'GET',
      url: '/resume-optimizer/resumes',
    }),
};

// ========== JOB MATCHER API ==========
export const jobMatcherAPI = {
  analyzeJobDescription: (jobDescription: string, userProfile?: any) =>
    request({
      method: 'POST',
      url: '/job-matcher/analyze',
      data: { jobDescription, userProfile },
    }),

  getMatches: () =>
    request({
      method: 'GET',
      url: '/job-matcher/matches',
    }),

  saveMatch: (matchData: any) =>
    request({
      method: 'POST',
      url: '/job-matcher/save',
      data: matchData,
    }),
};

// ========== INTERVIEW BOT API ==========
export const interviewBotAPI = {
  startInterview: (role: string, difficulty: string) =>
    request({
      method: 'POST',
      url: '/interview-bot/start',
      data: { role, difficulty },
    }),

  submitAnswer: (sessionId: string, answer: string) =>
    request({
      method: 'POST',
      url: '/interview-bot/answer',
      data: { sessionId, answer },
    }),

  getInterviewSessions: () =>
    request({
      method: 'GET',
      url: '/interview-bot/sessions',
    }),

  getSessionResults: (sessionId: string) =>
    request({
      method: 'GET',
      url: `/interview-bot/sessions/${sessionId}/results`,
    }),
};

// ========== STUDY PLANNER API ==========
export const studyPlannerAPI = {
  generatePlan: (params: {
    currentLevel: string;
    targetRole: string;
    timelineWeeks: number;
    weakAreas?: string[];
  }) =>
    request({
      method: 'POST',
      url: '/study-planner/generate',
      data: params,
    }),

  getPlans: () =>
    request({
      method: 'GET',
      url: '/study-planner/plans',
    }),

  updateProgress: (planId: string, progress: any) =>
    request({
      method: 'PATCH',
      url: `/study-planner/plans/${planId}/progress`,
      data: progress,
    }),
};

// ========== SAR WRITER API ==========
export const sarWriterAPI = {
  generateSAR: (params: {
    suspiciousBehavior: string;
    customerInfo: any;
    transactionDetails: any;
    additionalContext?: string;
  }) =>
    request({
      method: 'POST',
      url: '/sar-writer/generate',
      data: params,
    }),

  getSARs: () =>
    request({
      method: 'GET',
      url: '/sar-writer/sars',
    }),

  getSAR: (sarId: string) =>
    request({
      method: 'GET',
      url: `/sar-writer/sars/${sarId}`,
    }),

  exportSAR: (sarId: string, format: 'pdf' | 'docx') =>
    request({
      method: 'GET',
      url: `/sar-writer/sars/${sarId}/export?format=${format}`,
      responseType: 'blob',
    }),
};

// ========== SUBSCRIPTION API ==========
export const subscriptionAPI = {
  getPlans: () =>
    request({
      method: 'GET',
      url: '/subscription/plans',
    }),

  getCurrentSubscription: () =>
    request({
      method: 'GET',
      url: '/subscription/current',
    }),

  createOrder: (planId: string) =>
    request({
      method: 'POST',
      url: '/subscription/create-order',
      data: { planId },
    }),

  verifyPayment: (paymentData: any) =>
    request({
      method: 'POST',
      url: '/subscription/verify-payment',
      data: paymentData,
    }),

  cancelSubscription: () =>
    request({
      method: 'POST',
      url: '/subscription/cancel',
    }),
};

// ========== USER API ==========
export const userAPI = {
  getProfile: () =>
    request({
      method: 'GET',
      url: '/user/profile',
    }),

  updateProfile: (profileData: any) =>
    request({
      method: 'PATCH',
      url: '/user/profile',
      data: profileData,
    }),

  getUsageStats: () =>
    request({
      method: 'GET',
      url: '/user/usage-stats',
    }),
};

export default apiClient;
