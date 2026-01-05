/**
 * Utility functions for test automation
 */

/**
 * Calculate similarity percentage between two strings based on matching words
 * @param {string} str1 - First string to compare
 * @param {string} str2 - Second string to compare
 * @returns {number} Similarity percentage (0-100)
 */
function calculateSimilarity(str1, str2) {
  // Normalize strings for comparison
  const s1 = str1.toLowerCase().trim();
  const s2 = str2.toLowerCase().trim();
  
  // Count matching words
  const words1 = s1.split(/\s+/);
  const words2 = s2.split(/\s+/);
  
  let matchingWords = 0;
  const maxLength = Math.max(words1.length, words2.length);
  
  for (let word of words1) {
    if (words2.includes(word)) {
      matchingWords++;
    }
  }
  
  // Calculate percentage
  const similarity = maxLength > 0 ? Math.round((matchingWords / maxLength) * 100) : 0;
  return similarity;
}

/**
 * Accept disclaimer if visible on page
 * @param {Page} page - Playwright page object
 * @param {Object} selectors - Selector configuration
 */
async function acceptDisclaimer(page, selectors) {
  try {
    await page.locator(selectors.disclaimerAcceptButton).click({ timeout: 5000 });
    console.log('[TEST] Disclaimer accepted');
  } catch (e) {
    console.log('[TEST] No disclaimer to accept');
  }
}

/**
 * Wait for loader to appear and disappear
 * @param {Page} page - Playwright page object
 * @param {Object} selectors - Selector configuration
 * @param {string} lang - Language for logging
 */
async function waitForLoader(page, selectors, lang) {
  try {
    await page.locator(selectors.loaderIcon).waitFor({ state: 'visible', timeout: 10000 });
    console.log(`[TEST] [${lang}] Loader appeared`);
    await page.locator(selectors.loaderIcon).waitFor({ state: 'hidden', timeout: 60000 });
    console.log(`[TEST] [${lang}] Loader disappeared`);
  } catch (e) {
    console.log(`[TEST] [${lang}] Loader detection skipped`);
  }
}

/**
 * Capture response text from chatbot
 * @param {Page} page - Playwright page object
 * @param {Object} selectors - Selector configuration
 * @returns {Promise<string|null>} Response text or null if not found
 */
async function captureResponse(page, selectors) {
  const elements = await page.locator(selectors.chatResponse).all();
  return elements.length > 0 ? await elements[elements.length - 1].innerText() : null;
}

/**
 * Send prompt and capture response
 * @param {Page} page - Playwright page object
 * @param {string} placeholder - Input placeholder text
 * @param {string} prompt - Prompt to send
 * @param {Object} selectors - Selector configuration
 * @param {string} lang - Language for logging
 * @returns {Promise<string|null>} Response text or null if not found
 */
async function sendAndCaptureResponse(page, placeholder, prompt, selectors, lang) {
  console.log(`[TEST] [${lang}] Sending prompt: "${prompt}"`);
  await page.getByPlaceholder(placeholder).fill(prompt);
  await page.locator(selectors.sendButton).click();
  
  try {
    await page.locator(selectors.chatResponse).waitFor({ state: 'visible', timeout: 60000 });
  } catch (e) {
    console.log(`[TEST] [${lang}] ⚠️ Response timeout`);
  }
  
  return captureResponse(page, selectors);
}

/**
 * Validate and report similarity between responses
 * @param {string} firstResponse - First response text
 * @param {string|null} secondResponse - Second response text (optional)
 * @param {string} lang - Language for logging
 * @param {string|null} expected - Expected response (optional)
 * @param {Object} expectations - Expect object from playwright test
 */
function validateSimilarity(firstResponse, secondResponse, lang, expected = null, expectations = null) {
  if (expected && expectations) {
    const similarity = calculateSimilarity(expected, firstResponse);
    const status = similarity >= 50 ? `✅ MATCHING (${similarity}%)` : `⚠️ LESSER (${similarity}%)`;
    console.log(`[TEST] [${lang}] Similarity with expected: ${status}`);
    expectations(similarity).toBeGreaterThanOrEqual(30);
  }
  
  if (secondResponse) {
    const similarity = calculateSimilarity(firstResponse, secondResponse);
    console.log(`[TEST] [${lang}] Response consistency: ${similarity >= 50 ? 'CONSISTENT' : 'DIFFERENT'} (${similarity}%)`);
  }
}

module.exports = {
  calculateSimilarity,
  acceptDisclaimer,
  waitForLoader,
  captureResponse,
  sendAndCaptureResponse,
  validateSimilarity,
};
