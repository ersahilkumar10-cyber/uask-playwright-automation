# U-Ask Chatbot Automation (Playwright + JavaScript)

## 📘 Overview
Automated end-to-end testing for UAE Government's **U-Ask** generative AI chatbot.

Covers:
- Chatbot UI behavior (desktop/mobile)
- AI response validation (EN/AR) with similarity checking
- Security and injection handling

---

## 🧩 Installation
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

---

## ▶️ Run Tests

### Using npm scripts (recommended):
```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# Run in debug mode with Inspector
npm run test:debug

# Run specific test suites
npm run test:capture      # Capture & validate responses
npm run test:ui           # UI behavior tests
npm run test:security     # Security & injection tests

# View HTML report
npm run report
```

### Using playwright CLI:
```bash
# Run all tests
npx playwright test

# Run specific file
npx playwright test tests/uask_chatbot.spec.js

# Run in headed mode
npx playwright test --headed

# Run in debug mode
npx playwright test --debug
```

---

## 📁 Project Structure
```
uask-playwright-automation/
├── tests/
│   ├── capture-validate-response.specs.js  # Capture responses & validate similarity
│   ├── uask_chatbot.spec.js               # UI behavior tests
│   └── uask_chatbot_security.spec.js      # Security & injection tests
├── utils/
│   ├── helpers.js                          # Reusable test helper functions
│   └── constants.js                        # Constants & configuration
├── test-data.json                          # Test data (selectors, prompts, responses)
├── playwright.config.js                    # Playwright configuration
├── package.json                            # Dependencies & npm scripts
└── README.md                               # This file
```

---

## 🧪 Configure Language / Data
- Modify prompts or expected responses in `test-data.json`
- Update selectors if UI changes
- Adjust timeouts in `utils/constants.js` if needed

---

## 📚 Helper Functions (utils/helpers.js)

Available reusable functions for test files:

### `calculateSimilarity(str1, str2)`
Calculates word-based similarity percentage between two strings (0-100%).

### `acceptDisclaimer(page, selectors)`
Handles disclaimer popup acceptance with error handling.

### `waitForLoader(page, selectors, lang)`
Waits for loader icon to appear and disappear with logging.

### `captureResponse(page, selectors)`
Extracts chatbot response text from the page.

### `sendAndCaptureResponse(page, placeholder, prompt, selectors, lang)`
Sends a prompt and automatically captures the response.

### `validateSimilarity(firstResponse, secondResponse, lang, expected, expect)`
Validates and reports similarity between responses with thresholds.

**Usage:**
```javascript
const { sendAndCaptureResponse, acceptDisclaimer } = require('../utils/helpers');

await acceptDisclaimer(page, testData.selectors);
const response = await sendAndCaptureResponse(
  page,
  testData.placeholders.chatInput,
  'Your prompt here',
  testData.selectors,
  'EN'
);
```

---

## ⚙️ Configuration

### Timeouts (utils/constants.js)
- `SHORT`: 5s - Quick operations
- `MEDIUM`: 10s - Element visibility
- `LONG`: 30s - Response waiting
- `EXTRA_LONG`: 60s - Chatbot processing

### Similarity Thresholds
- `MINIMUM_ACCEPTABLE`: 30% - Minimum to pass
- `GOOD_MATCH`: 50% - Considered a good match

---

## 📸 Reports & Logs
After test execution:
```bash
npm run report
```

- **HTML Report:** `playwright-report/index.html`
- **Test Results:** `test-results/` directory
- **Videos:** Captured on failure
- **Screenshots:** Captured on failure

---

## 🔒 Security Tests
Located in `tests/uask_chatbot_security.spec.js`:
- Input sanitization (special characters, script tags)
- Malicious prompt handling
- Response integrity validation

---

## 🐛 Troubleshooting

### Tests timing out
- Check internet connection and website availability
- Increase timeout in `utils/constants.js` if needed
- Run with `--debug` flag to inspect

### Selector not found
- Verify `test-data.json` selectors match current UI
- Use `npx playwright codegen <url>` to update selectors
- Check browser compatibility

### Low similarity scores
- Website AI responses may vary
- Adjust `GOOD_MATCH` threshold in `utils/constants.js`
- Check for expected response in `test-data.json`

---

## 📊 Test Data (test-data.json)
```json
{
  "baseUrl": "https://ask.u.ae/en/uask",
  "selectors": {
    "chatWidget": "role=textbox[name='Please ask me a question']",
    "sendButton": "role=button[name='Send Message']",
    "disclaimerAcceptButton": "role=button[name='Accept and continue']",
    ...
  },
  "prompts": [
    {
      "language": "EN",
      "prompt": "Your test question",
      "expectedResponse": "Captured response..."
    }
  ]
}
```

---

## ✅ Best Practices

1. **Run capture test first:** `npm run test:capture`
2. **Then run validation:** `npm run test:ui` or `npm run test:security`
3. **Check reports:** `npm run report`
4. **Use helpers:** Don't hardcode selectors/actions
5. **Update test-data:** Keep responses current

---

## 📝 Notes
- Tests use explicit waits instead of hard timeouts
- Similarities calculated using word-matching algorithm
- All selectors defined centrally in test-data.json
- Helper functions extracted for code reuse
npx playwright show-report
```
View screenshots and videos for failed cases under:
```
/playwright-report/
```

---

## 📊 Test Coverage Summary
| Category | Tests | Description |
|-----------|--------|-------------|
| UI Behavior | 3 | Widget load, input, multilingual |
| GPT Response Validation | 2 | English & Arabic prompts |
| Security & Injection | 2 | Input sanitization, malicious prompt |

---

**Author:** QA Automation Project – U-Ask Chatbot
