const { test, expect } = require('@playwright/test');
const testData = require('../test-data.json');
const { 
  calculateSimilarity, 
  acceptDisclaimer, 
  waitForLoader, 
  captureResponse, 
  sendAndCaptureResponse, 
  validateSimilarity 
} = require('../utils/helpers');
const fs = require('fs');
const path = require('path');

test.describe.serial('U-Ask Chatbot - Complete Test Suite', () => {
  
  test.describe('1. Update Expected Responses (Runs First)', () => {
    test('Capture responses from EN & AR prompts', async ({ page }) => {
      for (let i = 0; i < testData.prompts.length; i++) {
        const prompt = testData.prompts[i];
        const isArabic = prompt.language === 'AR';
        const placeholder = isArabic ? testData.placeholders.chatInputAR : testData.placeholders.chatInput;
        
        console.log(`\n[TEST] ========== Processing ${prompt.language} prompt ==========`);
        
        await page.goto(testData.baseUrl);
        await acceptDisclaimer(page, testData.selectors);
        
        if (isArabic) {
          console.log('[TEST] Switching to Arabic mode...');
          await page.locator(testData.selectors.languageSwitchArabic).click();
          await page.locator(testData.selectors.languageSwitchArabic).waitFor({ state: 'attached', timeout: 5000 });
        }
        
        await page.locator(testData.selectors.chatWidget).click();
        
        // First response
        const firstResponse = await sendAndCaptureResponse(page, placeholder, prompt.prompt, testData.selectors, prompt.language);
        
        if (firstResponse) {
          console.log(`[TEST] [${prompt.language}] ✅ First response: ${firstResponse.substring(0, 80)}...`);
          
          await page.locator(testData.selectors.copyButton).waitFor({ state: 'visible', timeout: 10000 });
          await page.locator(testData.selectors.likeButton).waitFor({ state: 'visible', timeout: 10000 });
          
          // Second response for similarity check
          await page.locator(testData.selectors.chatWidget).click();
          const secondResponse = await sendAndCaptureResponse(page, placeholder, prompt.prompt, testData.selectors, prompt.language);
          
          if (secondResponse) {
            console.log(`[TEST] [${prompt.language}] ✅ Second response: ${secondResponse.substring(0, 80)}...`);
            const similarity = calculateSimilarity(firstResponse, secondResponse);
            console.log(`[TEST] [${prompt.language}] Consistency: ${similarity >= 50 ? '✅ MATCHING' : '⚠️ DIFFERENT'} (${similarity}%)`);
          }
          
          testData.prompts[i].expectedResponse = firstResponse;
        }
      }
      
      fs.writeFileSync(path.join(__dirname, '..', 'test-data.json'), JSON.stringify(testData, null, 2));
      console.log('\n[TEST] ✅ Responses saved to test-data.json');
    });
  });

  test.describe('2. Response Validation - Check Similarity (Runs After Capture)', () => {
    test('Validate EN prompt - Check similarity', async ({ page }) => {
      const freshData = require('../test-data.json');
      const prompt = freshData.prompts[0];
      
      await page.goto(freshData.baseUrl);
      await acceptDisclaimer(page, freshData.selectors);
      await page.click(freshData.selectors.chatWidget);
      
      const response = await sendAndCaptureResponse(page, freshData.placeholders.chatInput, prompt.prompt, freshData.selectors, 'EN');
      
      expect(response?.length).toBeGreaterThan(0);
      if (response) {
        const freshData = require('../test-data.json');
        validateSimilarity(response, null, 'EN', freshData.prompts[0].expectedResponse, expect);
      }
    });

    test('Validate AR prompt - Check similarity', async ({ page }) => {
      const freshData = require('../test-data.json');
      const prompt = freshData.prompts[1];
      
      await page.goto(freshData.baseUrl);
      await acceptDisclaimer(page, freshData.selectors);
      
      await page.locator(freshData.selectors.languageSwitchArabic).click();
      await page.waitForTimeout(1000);
      await page.click(freshData.selectors.chatWidget);
      
      const response = await sendAndCaptureResponse(page, freshData.placeholders.chatInputAR, prompt.prompt, freshData.selectors, 'AR');
      
      expect(response?.length).toBeGreaterThan(0);
      if (response) {
        const freshData = require('../test-data.json');
        validateSimilarity(response, null, 'AR', freshData.prompts[1].expectedResponse, expect);
      }
    });
  });
});
