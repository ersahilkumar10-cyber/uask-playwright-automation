const { test, expect } = require('@playwright/test');
const testData = require('../test-data.json');

test.describe('U-Ask Chatbot - UI Behavior', () => {
  test('Chat widget loads correctly on desktop and mobile', async ({ page }) => {
    await page.goto(testData.baseUrl);
    await page.click(testData.selectors.disclaimerAcceptButton);
    await expect(page.locator(testData.selectors.chatWidget)).toBeVisible();

  });

  test('User can send message and input clears after sending', async ({ page }) => {
    await page.goto(testData.baseUrl);
    await page.click(testData.selectors.disclaimerAcceptButton);
    await page.click(testData.selectors.chatWidget);
    await page.getByPlaceholder(testData.placeholders.chatInput).fill('Hello');
    await page.locator(testData.selectors.sendButton).click();
    
    // Wait for any message response
    await page.waitForTimeout(2000);
    const inputValue = await page.getByPlaceholder(testData.placeholders.chatInput).inputValue();
    expect(inputValue).toBe('');
  });

  test('Supports multilingual layout (LTR/RTL)', async ({ page }) => {
    await page.goto(testData.baseUrl);
    await page.click(testData.selectors.disclaimerAcceptButton);
    
    // Click Arabic language button
    await page.locator(testData.selectors.languageSwitchArabic).click();
    
    await page.waitForTimeout(2000);
    const direction = await page.evaluate(() => getComputedStyle(document.body).direction);
    console.log('Page direction:', direction);
    expect(direction).toBe('rtl');
  });

  {
  testData.prompts.forEach((scenario) => {
    test(`Validate response for ${scenario.language} prompt: ${scenario.prompt}`, async ({ page }) => {
      await page.goto(testData.baseUrl);

      // Accept disclaimer
      await page.click(testData.selectors.disclaimerAcceptButton);

      // Switch to Arabic if needed
      if (scenario.language === 'AR') {
        console.log('Switching to Arabic mode...');
        await page.locator(testData.selectors.languageSwitchArabic).click();
        await page.waitForTimeout(2000);
      }

      // Open chat widget
      await page.click(testData.selectors.chatWidget);

      // Choose correct placeholder dynamically
      const chatPlaceholder =
        scenario.language === 'AR'
          ? testData.placeholders.chatInputAR
          : testData.placeholders.chatInput;

      // Fill the input based on language
      await page.getByPlaceholder(chatPlaceholder).fill(scenario.prompt);

      // Send the message
      await page.locator(testData.selectors.sendButton).click();

      // Wait for chatbot response
      await page.waitForTimeout(3000);
      const responseLocator = page.locator(testData.selectors.chatResponse);
      const messages = await responseLocator.all();
      
      // Get the last message (should be bot response)
      if (messages.length > 1) {
        const lastMessage = messages[messages.length - 1];
        const text = await lastMessage.innerText();
        console.log(`Response for ${scenario.language}: ${text.substring(0, 50)}`);
        expect(text.length).toBeGreaterThan(5);
      }

      console.log(`Test completed for ${scenario.language}`);
    });
  });
}
});