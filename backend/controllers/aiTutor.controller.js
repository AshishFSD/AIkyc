// AI Tutor controller
const admin = require('../config/firebase.config');
const openaiService = require('../services/openai.service');
const { APIError } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

const db = admin.firestore();

/**
 * Send message to AI tutor
 */
exports.sendMessage = async (req, res) => {
  const { message, conversationId } = req.body;
  const userId = req.user.uid;

  if (!message || message.trim().length === 0) {
    throw new APIError('Message is required', 400);
  }

  try {
    let conversation;
    let conversationRef;

    // Get or create conversation
    if (conversationId) {
      conversationRef = db.collection('conversations').doc(conversationId);
      const conversationDoc = await conversationRef.get();
      
      if (!conversationDoc.exists) {
        throw new APIError('Conversation not found', 404);
      }
      
      conversation = conversationDoc.data();
      
      // Verify ownership
      if (conversation.userId !== userId) {
        throw new APIError('Unauthorized access to conversation', 403);
      }
    } else {
      // Create new conversation
      conversationRef = db.collection('conversations').doc();
      conversation = {
        id: conversationRef.id,
        userId,
        title: message.slice(0, 50) + (message.length > 50 ? '...' : ''),
        messages: [],
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      };
    }

    // Add user message to conversation
    const userMessage = {
      id: db.collection('messages').doc().id,
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    conversation.messages.push(userMessage);

    // Prepare messages for OpenAI
    const systemMessage = openaiService.createSystemMessage('ai-tutor-system');
    const chatMessages = [
      systemMessage,
      ...conversation.messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    // Get AI response
    const aiResponse = await openaiService.getChatCompletion(chatMessages, {
      temperature: 0.7,
      maxTokens: 1500,
    });

    // Add AI message to conversation
    const assistantMessage = {
      id: db.collection('messages').doc().id,
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date().toISOString(),
    };

    conversation.messages.push(assistantMessage);
    conversation.updatedAt = admin.firestore.FieldValue.serverTimestamp();

    // Save conversation
    await conversationRef.set(conversation, { merge: true });

    // Update usage stats
    await db.collection('usageStats').doc(userId).set(
      {
        userId,
        aiTutorMessages: admin.firestore.FieldValue.increment(1),
        totalAICreditsUsed: admin.firestore.FieldValue.increment(1),
        lastActivityDate: admin.firestore.FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    logger.info(`AI Tutor message processed for user ${userId}`);

    res.status(200).json({
      success: true,
      data: {
        conversationId: conversationRef.id,
        message: assistantMessage,
      },
    });
  } catch (error) {
    logger.error('AI Tutor error:', error);
    throw error;
  }
};

/**
 * Get all conversations for user
 */
exports.getConversations = async (req, res) => {
  const userId = req.user.uid;
  const { limit = 20, offset = 0 } = req.query;

  try {
    const conversationsSnapshot = await db
      .collection('conversations')
      .where('userId', '==', userId)
      .orderBy('updatedAt', 'desc')
      .limit(parseInt(limit))
      .offset(parseInt(offset))
      .get();

    const conversations = conversationsSnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title,
        messageCount: data.messages?.length || 0,
        lastMessage: data.messages?.[data.messages.length - 1]?.content.slice(0, 100),
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate(),
      };
    });

    res.status(200).json({
      success: true,
      data: conversations,
      total: conversations.length,
    });
  } catch (error) {
    logger.error('Get conversations error:', error);
    throw error;
  }
};

/**
 * Get specific conversation
 */
exports.getConversation = async (req, res) => {
  const { conversationId } = req.params;
  const userId = req.user.uid;

  try {
    const conversationDoc = await db.collection('conversations').doc(conversationId).get();

    if (!conversationDoc.exists) {
      throw new APIError('Conversation not found', 404);
    }

    const conversation = conversationDoc.data();

    // Verify ownership
    if (conversation.userId !== userId) {
      throw new APIError('Unauthorized access to conversation', 403);
    }

    res.status(200).json({
      success: true,
      data: {
        id: conversationDoc.id,
        ...conversation,
        createdAt: conversation.createdAt?.toDate(),
        updatedAt: conversation.updatedAt?.toDate(),
      },
    });
  } catch (error) {
    logger.error('Get conversation error:', error);
    throw error;
  }
};

/**
 * Delete conversation
 */
exports.deleteConversation = async (req, res) => {
  const { conversationId } = req.params;
  const userId = req.user.uid;

  try {
    const conversationDoc = await db.collection('conversations').doc(conversationId).get();

    if (!conversationDoc.exists) {
      throw new APIError('Conversation not found', 404);
    }

    const conversation = conversationDoc.data();

    // Verify ownership
    if (conversation.userId !== userId) {
      throw new APIError('Unauthorized access to conversation', 403);
    }

    await db.collection('conversations').doc(conversationId).delete();

    logger.info(`Conversation ${conversationId} deleted by user ${userId}`);

    res.status(200).json({
      success: true,
      message: 'Conversation deleted successfully',
    });
  } catch (error) {
    logger.error('Delete conversation error:', error);
    throw error;
  }
};

/**
 * Update conversation title
 */
exports.updateTitle = async (req, res) => {
  const { conversationId } = req.params;
  const { title } = req.body;
  const userId = req.user.uid;

  if (!title || title.trim().length === 0) {
    throw new APIError('Title is required', 400);
  }

  try {
    const conversationDoc = await db.collection('conversations').doc(conversationId).get();

    if (!conversationDoc.exists) {
      throw new APIError('Conversation not found', 404);
    }

    const conversation = conversationDoc.data();

    // Verify ownership
    if (conversation.userId !== userId) {
      throw new APIError('Unauthorized access to conversation', 403);
    }

    await db.collection('conversations').doc(conversationId).update({
      title: title.trim(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    res.status(200).json({
      success: true,
      message: 'Title updated successfully',
    });
  } catch (error) {
    logger.error('Update title error:', error);
    throw error;
  }
};
