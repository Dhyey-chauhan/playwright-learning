import { test, expect } from "@playwright/test";
import path from "path";

// run test cases parrrelly.
test.describe.configure( { mode: "parallel" } );

test.describe("Registration Form Test Suite", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://demoqa.com/automation-practice-form");
        // Wait for form to fully load
        await page.waitForLoadState("domcontentloaded");
    });

    // TEST 1 — Complete Registration Form
    test("should complete registration form successfully", async ({ page }) => {

        // Enter First Name
        await page.getByPlaceholder("First Name").fill("Dhyey");

        // Enter Last Name
        await page.getByPlaceholder("Last Name").fill("Chauhan");

        // Enter Email
        await page.locator("#userEmail").fill("dhyeychauhan165@gmail.com");

        //  Select Gender - Radio Button
        await page.locator("#gender-radio-1").click(); // Male

        //  Enter Mobile Number
        await page.getByPlaceholder("Mobile Number").fill("9876543210");

        //  Select Subjects (Dynamic field)
        await page.locator("#subjectsInput").fill("Math");
        await page.locator(".subjects-auto-complete__option").first().click();

        //  Select Hobbies (Checkboxes)
        await page.getByLabel("Sports").click(); // Sports
        await page.getByLabel("Reading").click(); // Reading

        //  Upload File
       await page.locator("#uploadPicture").setInputFiles(path.join(process.cwd(), "files", "photo.png")
);

        //  Enter Current Address
        await page.getByPlaceholder("Current Address").fill("123 Main Street, Ahmedabad, Gujarat");

        //  Select State (Dynamic Dropdown)
        await page.locator("#state").click();
        await page.waitForTimeout(500);
        await page.getByText("NCR", { exact: true }).click();

        // Select City (Loads after State)
        await page.locator("#city").click();
        await page.waitForTimeout(500);
        await page.getByText("Delhi", { exact: true }).click();

        //  Submit Form
        await page.getByRole("button", { name: "Submit" }).click();

        // VALIDATIONS

        // Verify success modal appears
        await page.locator(".modal-content").waitFor({ state: "visible" });

        //  Verify success message
        await expect(page.locator("#example-modal-sizes-title-lg"))
            .toHaveText("Thanks for submitting the form");

        // Verify submitted data in confirmation table
        await expect(page.locator(".table-responsive"))
            .toBeVisible();

        //  Verify specific field values in confirmation
        await expect(page.locator(".table-responsive"))
            .toContainText("Dhyey Chauhan");

        await expect(page.locator(".table-responsive"))
            .toContainText("dhyeychauhan165@gmail.com");

        await expect(page.locator(".table-responsive"))
            .toContainText("9876543210");

        console.log(" Registration form submitted successfully!");
    });

  
    // TEST 2 — Validation - Empty Form Submit 
    test("should show validation on empty form submit", async ({ page }) => {

        // Click submit without filling anything
        await page.locator("#submit").click();

        //  Required fields should be highlighted red
        await expect(page.locator("#firstName"))
            .toHaveCSS("border-color", "rgb(220, 53, 69)");

        await expect(page.locator("#lastName"))
            .toHaveCSS("border-color", "rgb(220, 53, 69)");

        await expect(page.locator("#userNumber"))
            .toHaveCSS("border-color", "rgb(220, 53, 69)");

        //  Form should NOT submit
        await expect(page.locator(".modal-content")).toBeHidden();

        console.log(" Validation working correctly!");
    });

    // TEST 3 — waitForResponse + waitForLoadState
    test("should demonstrate waitForResponse and waitForLoadState", async ({ page }) => {

        //  waitForLoadState — Wait for page to fully load
        await page.goto("https://demoqa.com/automation-practice-form");

        // Waits for HTML to load
        await page.waitForLoadState("load");
        console.log(" Page HTML loaded");

        // Waits for DOM to be ready
        await page.waitForLoadState("domcontentloaded");
        console.log(" DOM Content loaded");


        //  waitForResponse — capture API response during navigation
        const responsePromise = page.waitForResponse(
            response =>
                response.url().includes("demoqa.com") &&
                response.status() === 200
        );

        await page.locator("#firstName").fill("Dhyey");
        await page.locator("#lastName").fill("Chauhan");
        await page.locator("#userEmail").fill("dhyechauhan165@gmail.com");
        await page.locator("label[for='gender-radio-1']").click();
        await page.locator("#userNumber").fill("9876543210");

        //  Submit and capture response
        await page.locator("#submit").click();

        const response = await responsePromise;
        console.log("Response URL    :", response.url());
        console.log(" Response Status :", response.status());

        // Verify modal appears after response
        await page.locator(".modal-content").waitFor({ state: "visible" });
        await expect(page.locator("#example-modal-sizes-title-lg"))
            .toHaveText("Thanks for submitting the form");

        console.log("waitForResponse and waitForLoadState demonstrated!");
    });

});