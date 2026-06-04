import { test, expect } from '@playwright/test';

// verify usrname, password field and sign in button is visible or not on login page.
test("verify username and password fiel is visible or not" , async({page}) => {
    
    await page.goto("https://storedemo.testdino.com/login");

    const emailField = page.getByLabel("Email Address");
    const passwordField = page.getByLabel("Password");
    const signInButton = page.getByRole("button" , {name : "Sign In"});

    // const emailField = page.getByPlaceholder("Your email adress");
    // const passwordField = page.getByPlaceholder("Your password");

    // const emailField = page.locator("#login-email-label");
    // const passwordField = page.locator("#login-password-label");

    await expect(emailField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(signInButton).toBeVisible();

    // await expect(page.locator("#login-description")).toHaveText("Welcome back! Please sign in to access your account");
});

// login with valid credentials
test("verify user can login with valid credentials", async ({ page }) => {

    await page.goto("https://storedemo.testdino.com/login");

    const emailField = page.getByLabel("Email Address");
    const passwordField = page.getByLabel("Password");

    await emailField.fill("dhyeychauhan165@gmail.com");
    await passwordField.fill("dhyey@017");
    
    console.log("Email value:", await emailField.inputValue());
    console.log("Password value:", await passwordField.inputValue());

    const signInButton = page.getByRole("button" , {name : "Sign In"});

    await signInButton.click();

    await page.waitForTimeout(3000);
    await page.screenshot({ path: "after-login.png" });

    // await expect(page.getByRole("heading", { name: "Demo E-commerce Testing Store" })).toBeVisible({ timeout: 10000 });

    await expect(page.getByRole("heading", { name: "Your cart is empty" })).toBeVisible({ timeout: 10000 });

    await expect(page.getByRole("status")).toHaveText("Logged in successfully");
});

// testting site with the invalid credentials
test("user should not be able to login with invalid credentials", async ({ page }) => {

    await page.goto("https://storedemo.testdino.com/login");

    const emailField = page.getByLabel("Email Address");
    const passwordField = page.getByLabel("Password");

    await emailField.fill("dhyeychauhan165@gmail.com");
    await passwordField.fill("dhyey@123");

    const signInButton = page.getByRole("button" , {name : "Sign In"});

    await signInButton.click();

    await page.waitForTimeout(3000);
    await page.screenshot({ path: "after-login.png" });

    await expect(page.getByRole("status")).toHaveText("Invalid credentials");
});



// threee different locator stretergy i have used = getByLabel , getByPlaceholder and locator with id. 

// assertion i have used = toBeVisible , toHaveText and toBeVisible with timeout. 
