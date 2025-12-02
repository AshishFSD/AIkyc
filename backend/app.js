// Express app configuration
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const aiTutorRoutes = require('./routes/aiTutor.routes');
const tmSimulatorRoutes = require('./routes/tmSimulator.routes');
const caseGeneratorRoutes = require('./routes/caseGenerator.routes');
const resumeOptimizerRoutes = require('./routes/resumeOptimizer.routes');
const jobMatcherRoutes = require('./routes/jobMatcher.routes');
const interviewBotRoutes = require('./routes/interviewBot.routes');
const studyPlannerRoutes = require('./routes/studyPlanner.routes');
const sarWriterRoutes = require('./routes/sarWriter.routes');
const subscriptionRoutes = require('./routes/subscription.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

// ========== MIDDLEWARE ==========

// Security headers
app.use(helmet());

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000'];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, Postman, etc.)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression
app.use(compression());

// HTTP request logging
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api', limiter);

// ========== ROUTES ==========

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// API routes
app.use('/api/ai-tutor', aiTutorRoutes);
app.use('/api/tm-simulator', tmSimulatorRoutes);
app.use('/api/case-generator', caseGeneratorRoutes);
app.use('/api/resume-optimizer', resumeOptimizerRoutes);
app.use('/api/job-matcher', jobMatcherRoutes);
app.use('/api/interview-bot', interviewBotRoutes);
app.use('/api/study-planner', studyPlannerRoutes);
app.use('/api/sar-writer', sarWriterRoutes);
app.use('/api/subscription', subscriptionRoutes);
app.use('/api/user', userRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Global error handler (must be last)
app.use(errorHandler);

module.exports = app;
