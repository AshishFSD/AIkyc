// OpenAI API service wrapper
const OpenAI = require('openai');
const logger = require('../utils/logger');
const { APIError } = require('../middleware/errorHandler');

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const MODEL = process.env.OPENAI_MODEL || 'gpt-4-turbo-preview';

/**
 * Generic chat completion function
 * @param {Array} messages - Array of message objects with role and content
 * @param {Object} options - Additional options (temperature, max_tokens, etc.)
 * @returns {Promise<string>} - AI response content
 */
async function getChatCompletion(messages, options = {}) {
  try {
    const response = await openai.chat.completions.create({
      model: MODEL,
      messages,
      temperature: options.temperature || 0.7,
      max_tokens: options.maxTokens || 2000,
      top_p: options.topP || 1,
      frequency_penalty: options.frequencyPenalty || 0,
      presence_penalty: options.presencePenalty || 0,
      ...options,
    });

    const content = response.choices[0]?.message?.content;
    
    if (!content) {
      throw new APIError('No response from OpenAI', 500);
    }

    logger.info('OpenAI API call successful', {
      model: MODEL,
      tokens: response.usage?.total_tokens,
    });

    return content;
  } catch (error) {
    logger.error('OpenAI API error:', error);
    
    if (error.status === 429) {
      throw new APIError('OpenAI rate limit exceeded. Please try again later.', 429);
    }
    
    if (error.status === 401) {
      throw new APIError('OpenAI API authentication failed', 500);
    }
    
    throw new APIError('Failed to get AI response', 500);
  }
}

/**
 * Stream chat completion (for real-time responses)
 * @param {Array} messages - Array of message objects
 * @param {Function} onChunk - Callback for each chunk
 * @param {Object} options - Additional options
 */
async function getStreamingCompletion(messages, onChunk, options = {}) {
  try {
    const stream = await openai.chat.completions.create({
      model: MODEL,
      messages,
      temperature: options.temperature || 0.7,
      max_tokens: options.maxTokens || 2000,
      stream: true,
      ...options,
    });

    let fullResponse = '';

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        fullResponse += content;
        onChunk(content);
      }
    }

    logger.info('OpenAI streaming call successful');
    return fullResponse;
  } catch (error) {
    logger.error('OpenAI streaming error:', error);
    throw new APIError('Failed to get streaming AI response', 500);
  }
}

/**
 * Load prompt template from file
 * @param {string} templateName - Name of the prompt template file
 * @param {Object} variables - Variables to replace in template
 * @returns {string} - Processed prompt
 */
function loadPrompt(templateName, variables = {}) {
  const fs = require('fs');
  const path = require('path');
  
  try {
    const templatePath = path.join(__dirname, '../prompts', `${templateName}.txt`);
    let prompt = fs.readFileSync(templatePath, 'utf8');
    
    // Replace variables in template
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      prompt = prompt.replace(regex, value);
    });
    
    return prompt;
  } catch (error) {
    logger.error(`Failed to load prompt template: ${templateName}`, error);
    throw new APIError(`Prompt template not found: ${templateName}`, 500);
  }
}

/**
 * Create system message with prompt template
 * @param {string} templateName - Prompt template name
 * @param {Object} variables - Template variables
 * @returns {Object} - Message object
 */
function createSystemMessage(templateName, variables = {}) {
  const content = loadPrompt(templateName, variables);
  return { role: 'system', content };
}

/**
 * Estimate token count (rough approximation)
 * @param {string} text - Text to estimate
 * @returns {number} - Estimated token count
 */
function estimateTokens(text) {
  // Rough estimate: 1 token ≈ 4 characters
  return Math.ceil(text.length / 4);
}

/**
 * Truncate text to fit token limit
 * @param {string} text - Text to truncate
 * @param {number} maxTokens - Maximum tokens
 * @returns {string} - Truncated text
 */
function truncateToTokenLimit(text, maxTokens) {
  const estimatedTokens = estimateTokens(text);
  if (estimatedTokens <= maxTokens) {
    return text;
  }
  
  const ratio = maxTokens / estimatedTokens;
  const targetLength = Math.floor(text.length * ratio);
  return text.slice(0, targetLength) + '...';
}

module.exports = {
  getChatCompletion,
  getStreamingCompletion,
  loadPrompt,
  createSystemMessage,
  estimateTokens,
  truncateToTokenLimit,
  openai, // Export raw client for advanced use cases
};
