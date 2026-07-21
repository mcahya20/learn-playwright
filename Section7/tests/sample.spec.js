import { test, expect } from "@playwright/test";
import path from "path";

test.afterAll(async () => {});

test.afterEach(async ({ page }) => {});

test.beforeAll(async () => {});

test.beforeEach(async ({ page }) => {
  page.goto("http://localhost:3000/windows-dialogs.html");
});

test.describe("sample suite", () => {
  test("Test windows ", async ({ page }) => {
    const [testTab] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByTestId("open-new-tab").click(),
    ]); //Jalan secara pararel, ada aksi klik ke button Open New Tab dan menunggu event popup terbuka

    await testTab.waitForLoadState(); //Saat popup terbuka, tunggu sampai halaman selesai dimuat
    await expect(testTab.getByRole("heading", { level: 1 })).toHaveText(
      "New Tab Opened",
    ); //Verifikasi bahwa heading di tab baru memiliki teks "New Tab Opened"

    await testTab.close();
  });
  test("Test multi windows", async ({ page, context }) => {
    const [testTab] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByTestId("open-new-tab").click(),
    ]); //Jalan secara pararel, ada aksi klik ke button Open New Tab dan menunggu event popup terbuka

    const [testWindow] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByTestId("open-new-window").click(),
    ]); //Jalan secara pararel, ada aksi klik ke button Open New Tab dan menunggu event popup terbuka

    await testTab.waitForLoadState();
    await testWindow.waitForLoadState();

    expect(context.pages().length).toBe(3); //Verifikasi bahwa ada 3 halaman terbuka (halaman utama, tab baru, dan jendela baru)
  });
  test("Test external windows", async ({ page }) => {
    const [testExternal] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByTestId("open-external-link").click(),
    ]);

    await testExternal.waitForLoadState();
    await expect(testExternal).toHaveURL("https://playwright.dev/");
  });

  test("Test Iframes", async ({ page }) => {
    const internalIframe = page.frameLocator("#internal-frame");

    await expect(internalIframe.getByRole("heading", { level: 3 })).toHaveText(
      "Inside Frame Content",
    );
    await expect(
      internalIframe.getByText("This content is loaded inside an iframe."),
    ).toBeVisible();

    const valueFrameInput = "Something";
    await internalIframe.getByTestId("frame-text-input").fill(valueFrameInput);
    await internalIframe.getByTestId("frame-button").click();
    await expect(internalIframe.getByTestId("frame-output")).toHaveText(
      `Button clicked! Input value: "${valueFrameInput}"`,
    );
  });

  test("Test Alerts", async ({ page }) => {
    // Secara default, Playwright akan secara otomatis handle alert (otomatis nutup)
    page.on("dialog", (dialog) => {
      expect(dialog.type()).toBe("alert");
      console.log("Alert Message:", dialog.message());
      dialog.accept(); // Wajib ada ini, untuk menutup alert
    });
    await page.getByTestId("alert-dialog").click();
    await page.getByTestId("alert-dialog").click();
  });

  test("Test Confirm", async ({ page }) => {
    // Secara default, Playwright akan secara otomatis handle alert (otomatis nutup)
    page.once("dialog", (dialog) => {
      expect(dialog.type()).toBe("confirm");
      console.log("Alert Appeared");
      dialog.accept(); // Wajib ada ini, untuk menutup alert
      // dialog.dismiss();
    });
    await page.getByTestId("confirm-dialog").click();
    await page.getByTestId("confirm-dialog").click();
  });

  test("Test Prompt", async ({ page }) => {
    page.on("dialog", (dialog) => {
      console.log("Default: ", dialog.defaultValue());
      dialog.accept("Test Cahya");
    });

    await page.getByTestId("prompt-dialog").click();
  });

  test("Test Upload", async ({ page }) => {
    const fileInput = page.getByTestId("single-file-upload");

    await fileInput.setInputFiles(path.join(__dirname, "files", "myfile.pdf"));

    const multipleInput = page.getByTestId("multiple-file-upload");

    await multipleInput.setInputFiles([
      path.join(__dirname, "files", "image1.png"),
      path.join(__dirname, "files", "image2.png"),
    ]);

    const dropInput = page.locator("#drop-zone-input");
    await dropInput.setInputFiles(path.join(__dirname, "files", "myfile.pdf"));
  });

  test("Test Download", async ({ page }) => {
    const downloadPromise = page.waitForEvent("download");
    await page.getByTestId("download-text-file").click();
    const download = await downloadPromise;
    await download.saveAs(
      path.join(__dirname, "downloads", download.suggestedFilename()),
    );
  });
});
