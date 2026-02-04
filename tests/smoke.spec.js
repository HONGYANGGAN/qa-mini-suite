const { test, expect } = require("@playwright/test");

test("Smoke: example.com has the correct title", async ({ page }) => {
  await page.goto("https://example.com/");
  await expect(page).toHaveTitle("Example Domain");
});

test("Smoke: example.com has an H1 heading", async ({ page }) => {
  await page.goto("https://example.com/");
  const heading = page.locator("h1");
  await expect(heading).toHaveText("Example Domain");
});



test("Smoke: example.com validate the paragraph text exists", async({ page }) => {
  await page.goto("https://example.com/");
  const paragraph = page.locator("p",{
    hasText: "This domain is for use"
  });
  await expect(paragraph).toBeVisible();
});
