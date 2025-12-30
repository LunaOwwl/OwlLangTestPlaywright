# Localization Demo Test Suite - Playwright

Automated testing suite for the OwlLangDemo localization webpage using Playwright Test Framework.

## Features

- ✅ Tests all language translations against actual JSON language files
- ✅ Verifies button functionality (Yes/No)
- ✅ Checks element visibility across all languages
- ✅ Validates text display accuracy for all character sets (Latin, Cyrillic, Arabic, Greek, CJK)
- ✅ Confirms image visibility regardless of language
- ✅ Tests language switching behavior
- ✅ Template-based design for easy addition of new languages
- ✅ Parametrized test execution for single language testing
- ✅ Cross-browser testing (Chromium, Firefox, WebKit)
- ✅ Built-in HTML report with screenshots and videos
- ✅ Parallel test execution support

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone or download this test suite

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run install:browsers
```

4. Create a `languages` directory in the project root and place your language JSON files there:
```
project-root/
├── localization.spec.js
├── package.json
├── playwright.config.js
├── README.md
└── languages/
    ├── en.json
    ├── de.json
    ├── fr.json
    ├── nl.json
    ├── ar.json
    ├── el.json
    ├── ja.json
    ├── ko.json
    └── uk.json
```

## Project Structure

```
.
├── localization.spec.js      # Main test suite
├── package.json              # Dependencies and scripts
├── playwright.config.js      # Playwright configuration
├── README.md                 # This file
├── languages/                # Language JSON files directory
│   ├── en.json
│   ├── de.json
│   └── ...
├── playwright-report/        # HTML test report (generated)
└── test-results/            # Test artifacts (generated)
```

## Usage

### Run All Tests

Test all languages with all test cases in all browsers:
```bash
npm test
```

### Run Tests in Headed Mode (Visible Browser)

Watch the tests run in a real browser window:
```bash
npm run test:headed
```

### Run Tests with UI Mode (Interactive)

Use Playwright's interactive UI mode for debugging:
```bash
npm run test:ui
```

### Run Tests in Specific Browser

Test in a single browser:
```bash
npm run test:chromium   # Chromium/Chrome/Edge
npm run test:firefox    # Firefox
npm run test:webkit     # WebKit/Safari
```

### Run Tests for a Specific Language

Test only one language across all browsers:
```bash
npm run test:lang:en   # English
npm run test:lang:de   # German
npm run test:lang:fr   # French
npm run test:lang:nl   # Dutch
npm run test:lang:ar   # Arabic
npm run test:lang:el   # Greek
npm run test:lang:ja   # Japanese
npm run test:lang:ko   # Korean
npm run test:lang:uk   # Ukrainian
```

### Run Only Cross-Language Tests

Test language switching functionality:
```bash
npm run test:cross-lang
```

### Debug Tests

Run tests in debug mode with Playwright Inspector:
```bash
npm run test:debug
```

### View Test Report

After running tests, view the HTML report:
```bash
npm run report
```

## Test Coverage

### For Each Language

1. **Title** - Verifies correct translation
2. **Description** - Verifies correct translation
3. **Question** - Verifies correct translation
4. **Language Label** - Verifies correct translation
5. **Yes Button** - Verifies correct text
6. **No Button** - Verifies correct text
7. **Owl Image** - Confirms visibility and valid src
8. **Yes Alert** - Verifies correct response message
9. **No Alert** - Verifies correct response message
10. **Language Switch** - Confirms response clearing on language change
11. **Element Visibility** - Checks all elements are displayed

### Cross-Language Tests

- Image visibility across all language switches
- Text updates when language changes
- Response clearing between language switches
- Button functionality after multiple language switches

## Adding New Languages

To add support for a new language:

1. Add the language JSON file to the `languages/` directory (e.g., `es.json` for Spanish)

2. Update the `LANGUAGES` array in `localization.spec.js`:
```javascript
const LANGUAGES = ['en', 'de', 'fr', 'nl', 'ar', 'el', 'ja', 'ko', 'uk', 'es'];
```

3. (Optional) Add a new npm script in `package.json`:
```json
"test:lang:es": "playwright test --grep 'Language: ES'"
```

4. Run the tests:
```bash
npm test
```

The test suite will automatically:
- Load the new language file
- Generate all test cases for the new language
- Include it in cross-language tests

## Configuration

### Browser Selection

Edit `playwright.config.js` to enable/disable browsers:

```javascript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
]
```

### Parallel Execution

Enable parallel test execution in `playwright.config.js`:

```javascript
fullyParallel: true,
workers: 4, // Number of parallel workers
```

### Screenshots and Videos

Configure in `playwright.config.js`:

```javascript
use: {
  screenshot: 'only-on-failure', // 'on', 'off', 'only-on-failure'
  video: 'retain-on-failure',   // 'on', 'off', 'retain-on-failure', 'on-first-retry'
}
```

### Timeouts

Adjust timeouts in `playwright.config.js`:

```javascript
timeout: 60 * 1000,           // Global timeout
navigationTimeout: 30 * 1000,  // Navigation timeout
actionTimeout: 10 * 1000,      // Action timeout
```

### Language Files Path

If your language files are in a different location, update the path in `localization.spec.js`:

```javascript
const LANG_FILES_DIR = path.join(__dirname, 'your-directory-name');
```

## Advanced Usage

### Run Specific Test File

```bash
npx playwright test localization.spec.js
```

### Run Tests Matching Pattern

```bash
npx playwright test --grep "should display correct title"
```

### Run Tests with Specific Tag

```bash
npx playwright test --grep "@smoke"
```

### Generate Test Code

Use Playwright Codegen to record new tests:

```bash
npx playwright codegen https://lunaowwl.github.io/OwlLangDemo/
```

## Troubleshooting

### Browser Installation Issues

If browsers fail to install:
```bash
npx playwright install --with-deps
```

Or install specific browser:
```bash
npx playwright install chromium
```

### Test Failures

1. Check the HTML report: `npm run report`
2. View screenshots in `test-results/` directory
3. Watch videos of failed tests
4. Run in headed mode: `npm run test:headed`
5. Use UI mode for debugging: `npm run test:ui`

### Language File Errors

If language file loading fails:
- Verify JSON files are valid (use a JSON validator)
- Check file encoding is UTF-8
- Ensure filenames match the language codes in the `LANGUAGES` array

### Timeout Issues

If tests timeout:
- Check your internet connection
- Verify the website is accessible
- Increase timeouts in `playwright.config.js`

## Playwright Advantages

Compared to Selenium, Playwright offers:

- **Faster execution** - Built-in waiting mechanisms
- **Better reliability** - Auto-waiting for elements
- **Built-in test runner** - No need for Jest/Mocha
- **Rich debugging tools** - UI mode, trace viewer, inspector
- **Cross-browser testing** - Chromium, Firefox, WebKit
- **Better error messages** - Clear, actionable feedback
- **Automatic screenshots/videos** - On test failures
- **Network interception** - Mock APIs if needed
- **Mobile emulation** - Test responsive designs

## CI/CD Integration

### GitHub Actions

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Install dependencies
        run: npm ci
      - name: Install Playwright Browsers
        run: npx playwright install --with-deps
      - name: Run Playwright tests
        run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

### GitLab CI

```yaml
image: mcr.microsoft.com/playwright:v1.40.0-focal

test:
  script:
    - npm ci
    - npx playwright test
  artifacts:
    when: always
    paths:
      - playwright-report/
    expire_in: 1 week
```

## Best Practices

1. **Use UI mode during development** - Interactive debugging is powerful
2. **Run tests in headed mode first** - See what's happening
3. **Check HTML reports** - Rich information about failures
4. **Use specific language tests** - Faster feedback during development
5. **Keep language files up to date** - Tests read directly from files
6. **Review screenshots/videos** - Visual confirmation of issues
7. **Use trace viewer** - Deep dive into test execution

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)

## License

ISC
