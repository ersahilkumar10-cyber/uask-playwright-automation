/**
 * Constants and configuration for test automation
 */

// Timeouts (in milliseconds)
const TIMEOUTS = {
  SHORT: 5000,      // For quick operations like disclaimer acceptance
  MEDIUM: 10000,    // For element visibility checks
  LONG: 30000,      // For response waiting
  EXTRA_LONG: 60000, // For chatbot response with processing
};

// Similarity thresholds (percentage)
const SIMILARITY = {
  MINIMUM_ACCEPTABLE: 30,  // Minimum 30% similarity to pass test
  GOOD_MATCH: 50,          // 50% or more considered good match
};

// Log prefixes
const LOG_PREFIX = '[TEST]';

// Log messages
const MESSAGES = {
  DISCLAIMER_ACCEPTED: `${LOG_PREFIX} Disclaimer accepted`,
  DISCLAIMER_NOT_FOUND: `${LOG_PREFIX} No disclaimer to accept`,
  LOADER_APPEARED: (lang) => `${LOG_PREFIX} [${lang}] Loader appeared`,
  LOADER_DISAPPEARED: (lang) => `${LOG_PREFIX} [${lang}] Loader disappeared`,
  LOADER_SKIPPED: (lang) => `${LOG_PREFIX} [${lang}] Loader detection skipped`,
  RESPONSE_TIMEOUT: (lang) => `${LOG_PREFIX} [${lang}] ⚠️ Response timeout`,
  RESPONSE_CAPTURED: (lang, preview) => `${LOG_PREFIX} [${lang}] ✅ Response captured: ${preview}...`,
  SIMILARITY_MATCHING: (lang, percent) => `${LOG_PREFIX} [${lang}] ✅ MATCHING CONTEXT (${percent}%)`,
  SIMILARITY_LESSER: (lang, percent) => `${LOG_PREFIX} [${lang}] ⚠️ LESSER SIMILARITY (${percent}%)`,
  RESPONSES_SAVED: `${LOG_PREFIX} ✅ All responses captured and saved to test-data.json`,
  PROCESSING_PROMPT: (lang) => `${LOG_PREFIX} ========== Processing ${lang} prompt ==========`,
  SENDING_PROMPT: (lang, prompt) => `${LOG_PREFIX} [${lang}] Sending prompt: "${prompt}"`,
  CONSISTENCY_CHECK: (lang, status, percent) => `${LOG_PREFIX} [${lang}] Response consistency: ${status} (${percent}%)`,
};

// Response preview length for logs
const LOG_PREVIEW_LENGTH = 80;

module.exports = {
  TIMEOUTS,
  SIMILARITY,
  LOG_PREFIX,
  MESSAGES,
  LOG_PREVIEW_LENGTH,
};
