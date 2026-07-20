import { test, expect } from "@playwright/test";

test.afterAll(async () => {});

test.afterEach(async ({ page }) => {});

test.beforeAll(async () => {});

test.beforeEach(async ({ page }) => {
  page.goto("http://localhost:3000/windows-dialogs.html");
});

test.describe("sample suite", () => {
  test("Test one ", async ({ page }) => {
    // Add steps
  });
  test("Test two @smoke", async ({ page }) => {
    // Add steps
  });
  test(
    "Test three",
    {
      annotation: {
        type: "Issue",
        description: "https://github.com/microsoft/playwright/issues/23180",
      },
    },
    async ({ page }) => {},
  );
});
