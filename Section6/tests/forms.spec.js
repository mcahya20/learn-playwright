import { test, expect } from "@playwright/test";

test.afterAll(async () => {});

test.afterEach(async ({ page }) => {});

test.beforeAll(async () => {});

test.beforeEach(async ({ page }) => {
  page.goto("http://localhost:3000/form-controls.html");
});

test.describe("sample suite", () => {
  test("Test dropdowns ", async ({ page }) => {
    const selectCountry = page.getByTestId("country-select");

    await selectCountry.selectOption("ca"); //Berdasarkan valuenya
    await selectCountry.selectOption({ label: "France" }); //Berdasarkan labelnya
    await selectCountry.selectOption({ index: 1 }); //Berdasarkan Indexnya

    const selectCity = page.getByTestId("city-select");
    await selectCity.selectOption("miami");
    await selectCity.selectOption({ label: "New York" });
    await selectCity.selectOption({ index: 2 });

    const selectSkill = page.getByTestId("skills-trigger"); //Custom dropdown ini harus di buka dulu baru muncul optionnya
    await selectSkill.click();
    await page.getByTestId("skill-javascript").click();

    const skillsMenu = page.getByTestId("skills-menu");
    await skillsMenu.getByText("Python").click();
    await skillsMenu.locator('[data-value="java"]').click();
  });
  test("Test Radio Buttons and Checks", async ({ page }) => {
    await page
      .locator(".radio-group .radio-label", {
        hasText: /intermediate \(2-5 years\)/i,
      })
      .click(); //Pake metode regex, syntaxnya kaya gitu

    await page
      .locator(
        "#test-form > section:nth-child(3) > fieldset > div > label:nth-child(3) > span",
      )
      .check(); //Locatornya pake CSS, karna bentuknya radio button jadi bisa .check()

    await page
      .locator(
        "#test-form > section:nth-child(4) > fieldset > div > label:nth-child(1) > span",
      )
      .check(); //Locatornya pake CSS, karna bentuknya checkbox jadi bisa .check()

    await page
      .locator(
        "#test-form > section:nth-child(4) > fieldset > div > label:nth-child(1) > span",
      )
      .uncheck(); //Metode nge Uncheck value
  });
  test(
    "Test date pickers",
    {
      annotation: {
        type: "Issue",
        description: "https://github.com/microsoft/playwright/issues/23180",
      },
    },
    async ({ page }) => {
      await page.getByTestId("birth-date-picker").fill("2026-07-06"); //Playwright hanya mendukung fill datepicker menggunakan ISO Format: YYYY-MM-DD
      await page.getByTestId("datetime-picker").fill("2026-07-07T20:30"); //Playwright hanya mendukung fill datepicker dan waktu menggunakan ISO Format: YYYY-MM-DDTHH:mm (24-Hour)
      await page.getByTestId("custom-calendar-input").click();
      const prevMonth = page.getByTestId("prev-month");
      const nextMonth = page.getByTestId("next-month");

      await prevMonth.click();
      await nextMonth.click();

      const calGrid = page.getByTestId("calendar-grid"); //Ambil dulu containernya
      await calGrid.getByText("15").click();
    },
  );
  test("Test Auto suggest Dropdown", async ({ page }) => {
    const techField = page.getByTestId("technology-search");
    const suggestionList = page.getByTestId("suggestions-list");

    await techField.fill("Java");
    await suggestionList.getByText("JavaScript").click();

    const locationField = page.getByTestId("location-search");
    await locationField.fill("San");

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
  });
});
