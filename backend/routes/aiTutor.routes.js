// AI Tutor routes
const express = require('express');
const router = express.Router();
const { verifyAuth, checkAICredits } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');
const aiTutorController = require('../controllers/aiTutor.controller');

// All routes require authentication and AI credit check
router.use(verifyAuth);
router.use(checkAICredits);

/**
 * POST /api/ai-tutor/chat
 * Send a message to AI tutor and get response
 * Body: { message: string, conversationId?: string }
 */
router.post('/chat', asyncHandler(aiTutorController.sendMessage));

/**
 * GET /api/ai-tutor/conversations
 * Get all conversations for the authenticated user
 */
router.get('/conversations', asyncHandler(aiTutorController.getConversations));

/**
 * GET /api/ai-tutor/conversations/:conversationId
 * Get a specific conversation by ID
 */
router.get('/conversations/:conversationId', asyncHandler(aiTutorController.getConversation));

/**
 * DELETE /api/ai-tutor/conversations/:conversationId
 * Delete a conversation
 */
router.delete('/conversations/:conversationId', asyncHandler(aiTutorController.deleteConversation));

/**
 * POST /api/ai-tutor/conversations/:conversationId/title
 * Update conversation title
 * Body: { title: string }
 */
router.post('/conversations/:conversationId/title', asyncHandler(aiTutorController.updateTitle));

module.exports = router;
