import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:3000/isolation-test.html");
});

test.describe("sample suite", () => {
  test("Test data entry ", async ({ page }) => {
    await page.getByTitle("Please enter your full name").click();
    await page.keyboard.type("Billy Bil Bob");

    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+X");
    await page.keyboard.press("Control+V");

    await page.getByTitle("Please enter a valid email address").focus();
    // await page.keyboard.type("billy@gmail.com");
    await page.keyboard.insertText("billy@gmail.com");
  });
  test("Test better data entry", async ({ page }) => {
    await page.getByTitle("Please enter your full name").fill("Woody");
    await page
      .getByTitle("Please enter a valid email address")
      .pressSequentially("woody@gmail.com");

    await page.getByTestId("submit-button").press("Enter");
  });

  test("Test data ngambil text dari element", async ({ page }) => {
    console.log(await page.locator("#scenario-1-heading").textContent());
    console.log(await page.locator("#isolation-heading").innerText());
    console.log(await page.locator("h3").allTextContents());
    console.log(await page.locator("h3").allInnerTexts());
    await page.getByTitle("Please enter your full name").fill("Woody");
    console.log(
      await page.getByTitle("Please enter your full name").inputValue(),
    );
  });

  test("Test data ngambil attribute dari table data", async ({ page }) => {
    await page.getByTitle("Add a new row with random data").click();
    await page.getByTitle("Add a new row with random data").click();

    const table = page.getByRole("table");
    const tableHeader = await table.getByRole("columnheader").allInnerTexts();
    console.log(tableHeader);

    const rows = table.locator("tbody tr");
    console.log(`Row Data: ${await rows.allInnerTexts()}`);

    const cell = table.locator("tbody tr").nth(1).locator("td").nth(2);
    console.log(`Cell Data: ${await cell.innerText()}`);
  });
});
