// localization.spec.js
const { test, expect } = require('@playwright/test');
const fs = require('fs').promises;
const path = require('path');

// Configuration
const BASE_URL = 'https://lunaowwl.github.io/OwlLangDemo/';
const LANG_FILES_DIR = path.join(__dirname, 'languages'); // Adjust this path to your language files directory

// Available languages - add new languages here
const LANGUAGES = ['en', 'de', 'fr', 'nl', 'ar', 'el', 'ja', 'ko', 'uk'];

// Helper function to load language file
async function loadLanguageFile(langCode) {
  const filePath = path.join(LANG_FILES_DIR, `${langCode}.json`);
  const content = await fs.readFile(filePath, 'utf8');
  return JSON.parse(content);
}

// Helper function to select language
async function selectLanguage(page, langCode) {
  await page.selectOption('#languageSelect', langCode);
  // Wait a bit for the page to update
  await page.waitForTimeout(500);
}

// Load all language translations before tests
let languageTranslations = {};

test.beforeAll(async () => {
  for (const lang of LANGUAGES) {
    languageTranslations[lang] = await loadLanguageFile(lang);
  }
});

// Test template for each language
LANGUAGES.forEach(langCode => {
  test.describe(`Language: ${langCode.toUpperCase()}`, () => {
    let translations;

    test.beforeAll(() => {
      translations = languageTranslations[langCode];
    });

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE_URL);
      await selectLanguage(page, langCode);
    });

    test(`should display correct title for ${langCode}`, async ({ page }) => {
      const title = await page.locator('#title').textContent();
      expect(title).toBe(translations.title);
    });

    test(`should display correct description for ${langCode}`, async ({ page }) => {
      const description = await page.locator('#description').textContent();
      expect(description).toBe(translations.description);
    });

    test(`should display correct question for ${langCode}`, async ({ page }) => {
      const question = await page.locator('#question').textContent();
      expect(question).toBe(translations.question);
    });

    test(`should display correct language label for ${langCode}`, async ({ page }) => {
      const languageLabel = await page.locator('label[for="languageSelect"]').textContent();
      expect(languageLabel).toBe(translations.language);
    });

    test(`should display correct "Yes" button text for ${langCode}`, async ({ page }) => {
      const yesButton = await page.locator('#yesBtn').textContent();
      expect(yesButton).toBe(translations.yes);
    });

    test(`should display correct "No" button text for ${langCode}`, async ({ page }) => {
      const noButton = await page.locator('#noBtn').textContent();
      expect(noButton).toBe(translations.no);
    });

    test(`should display owl image for ${langCode}`, async ({ page }) => {
      const image = page.locator('#owlImage');
      await expect(image).toBeVisible();
      
      // Verify image has src attribute
      const src = await image.getAttribute('src');
      expect(src).toBeTruthy();
    });

    test(`should show correct alert when "Yes" button is clicked for ${langCode}`, async ({ page }) => {
      await page.locator('#yesBtn').click();
      
      // Wait for response to appear
      await page.waitForTimeout(300);
      
      const response = await page.locator('#response').textContent();
      expect(response).toBe(translations.yesAlert);
    });

    test(`should show correct alert when "No" button is clicked for ${langCode}`, async ({ page }) => {
      await page.locator('#noBtn').click();
      
      // Wait for response to appear
      await page.waitForTimeout(300);
      
      const response = await page.locator('#response').textContent();
      expect(response).toBe(translations.noAlert);
    });

    test(`should clear response when language is changed from ${langCode}`, async ({ page }) => {
      // Show a response first
      await page.locator('#yesBtn').click();
      await page.waitForTimeout(300);
      
      // Verify response is visible
      let response = await page.locator('#response').textContent();
      expect(response).toBeTruthy();
      
      // Change language
      const anotherLang = LANGUAGES.find(lang => lang !== langCode);
      await selectLanguage(page, anotherLang);
      
      // Verify response is cleared
      response = await page.locator('#response').textContent();
      expect(response).toBe('');
    });

    test(`should verify all elements are visible for ${langCode}`, async ({ page }) => {
      await expect(page.locator('#title')).toBeVisible();
      await expect(page.locator('#description')).toBeVisible();
      await expect(page.locator('#question')).toBeVisible();
      await expect(page.locator('#languageSelect')).toBeVisible();
      await expect(page.locator('#yesBtn')).toBeVisible();
      await expect(page.locator('#noBtn')).toBeVisible();
      await expect(page.locator('#owlImage')).toBeVisible();
    });
  });
});

// Cross-language functionality tests
test.describe('Cross-language functionality', () => {
  test('should maintain image visibility across all language switches', async ({ page }) => {
    await page.goto(BASE_URL);
    
    for (const lang of LANGUAGES) {
      await selectLanguage(page, lang);
      await expect(page.locator('#owlImage')).toBeVisible();
    }
  });

  test('should update all text elements when language changes', async ({ page }) => {
    await page.goto(BASE_URL);
    
    for (let i = 0; i < LANGUAGES.length - 1; i++) {
      const currentLang = LANGUAGES[i];
      const nextLang = LANGUAGES[i + 1];
      
      await selectLanguage(page, currentLang);
      const titleBefore = await page.locator('#title').textContent();
      
      await selectLanguage(page, nextLang);
      const titleAfter = await page.locator('#title').textContent();
      
      expect(titleBefore).not.toBe(titleAfter);
      expect(titleAfter).toBe(languageTranslations[nextLang].title);
    }
  });

  test('should clear response message when switching between any two languages', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Test switching from first to second language
    await selectLanguage(page, LANGUAGES[0]);
    await page.locator('#yesBtn').click();
    await page.waitForTimeout(300);
    
    let response = await page.locator('#response').textContent();
    expect(response).toBe(languageTranslations[LANGUAGES[0]].yesAlert);
    
    await selectLanguage(page, LANGUAGES[1]);
    response = await page.locator('#response').textContent();
    expect(response).toBe('');
  });

  test('should preserve button functionality after multiple language switches', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Switch through several languages
    for (let i = 0; i < Math.min(3, LANGUAGES.length); i++) {
      await selectLanguage(page, LANGUAGES[i]);
      
      // Test Yes button
      await page.locator('#yesBtn').click();
      await page.waitForTimeout(300);
      let response = await page.locator('#response').textContent();
      expect(response).toBe(languageTranslations[LANGUAGES[i]].yesAlert);
      
      // Refresh to clear response
      await page.reload();
      await selectLanguage(page, LANGUAGES[i]);
      
      // Test No button
      await page.locator('#noBtn').click();
      await page.waitForTimeout(300);
      response = await page.locator('#response').textContent();
      expect(response).toBe(languageTranslations[LANGUAGES[i]].noAlert);
      
      await page.reload();
    }
  });
});
