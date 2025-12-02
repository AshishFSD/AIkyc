// Firebase Admin authentication middleware
const admin = require('../config/firebase.config');
const { APIError } = require('./errorHandler');
const logger = require('../utils/logger');

/**
 * Verify Firebase ID token from request headers
 * Adds user data to req.user if valid
 */
const verifyAuth = async (req, res, next) => {
  try {
    // Extract token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new APIError('No token provided', 401);
    }

    const token = authHeader.split('Bearer ')[1];

    // Verify token with Firebase Admin
    const decodedToken = await admin.auth().verifyIdToken(token);
    
    // Attach user data to request object
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      emailVerified: decodedToken.email_verified,
    };

    logger.info(`User authenticated: ${req.user.email}`);
    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    
    if (error.code === 'auth/id-token-expired') {
      return next(new APIError('Token expired', 401));
    }
    
    if (error.code === 'auth/argument-error') {
      return next(new APIError('Invalid token format', 401));
    }
    
    next(new APIError('Authentication failed', 401));
  }
};

/**
 * Optional authentication - doesn't fail if no token provided
 * Useful for routes that work both authenticated and unauthenticated
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(); // No token, continue without user data
    }

    const token = authHeader.split('Bearer ')[1];
    const decodedToken = await admin.auth().verifyIdToken(token);
    
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      emailVerified: decodedToken.email_verified,
    };

    next();
  } catch (error) {
    // Token invalid, but continue without auth
    logger.warn('Optional auth failed, continuing without authentication');
    next();
  }
};

/**
 * Check if user has active subscription
 * Requires verifyAuth middleware to run first
 */
const requireSubscription = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new APIError('Authentication required', 401);
    }

    // Get user subscription from Firestore
    const db = admin.firestore();
    const subscriptionDoc = await db
      .collection('subscriptions')
      .where('userId', '==', req.user.uid)
      .where('status', '==', 'active')
      .limit(1)
      .get();

    if (subscriptionDoc.empty) {
      throw new APIError('Active subscription required', 403);
    }

    const subscription = subscriptionDoc.docs[0].data();
    
    // Check if subscription has expired
    if (subscription.endDate && subscription.endDate.toDate() < new Date()) {
      throw new APIError('Subscription expired', 403);
    }

    req.subscription = subscription;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Check AI credit limits based on subscription plan
 */
const checkAICredits = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new APIError('Authentication required', 401);
    }

    // Check if subscription has unlimited credits
    if (req.subscription && req.subscription.aiCredits === 'unlimited') {
      return next();
    }

    // Get usage stats
    const db = admin.firestore();
    const usageDoc = await db
      .collection('usageStats')
      .doc(req.user.uid)
      .get();

    if (!usageDoc.exists) {
      // Create new usage doc
      await db.collection('usageStats').doc(req.user.uid).set({
        userId: req.user.uid,
        totalAICreditsUsed: 0,
        lastActivityDate: admin.firestore.FieldValue.serverTimestamp(),
      });
      return next();
    }

    const usage = usageDoc.data();
    const creditLimit = req.subscription?.aiCredits || 50; // Default free tier limit

    if (usage.totalAICreditsUsed >= creditLimit) {
      throw new APIError('AI credit limit reached. Please upgrade your plan.', 429);
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  verifyAuth,
  optionalAuth,
  requireSubscription,
  checkAICredits,
};
