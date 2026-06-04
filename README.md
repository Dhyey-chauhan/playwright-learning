# 🚀 Playwright Automation Learning Project

## 📌 Overview

This repository contains Playwright automation practice, assignments, and hands-on implementations completed during the Playwright learning journey.

The project demonstrates:

* Browser automation
* UI testing
* Locators and assertions
* Form handling
* Wait strategies
* Cross-browser execution
* Real-world Playwright fundamentals

---

# 🛠 Tech Stack

* Playwright
* JavaScript
* Node.js
* VS Code
* Git & GitHub

---

# 📂 Project Structure

```bash
playwright-learning/
│
├── tests/
│   ├── diiferent-test
├── files/
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

# 📘 Topics Covered

## ✅ Day 1 – Playwright Introduction & Setup

### Topics

* What is Playwright?
* Why Playwright over Selenium/Cypress?
* Playwright Architecture
* Installing Playwright
* Project Setup
* Running Tests
* Playwright Inspector

### Assignment Completed

* Open Google
* Search for "Playwright Automation"
* Verify search box visibility
* Verify page title
* Execute tests in:

  * Chromium
  * Firefox
  * WebKit

---

## ✅ Day 2 – Locators & Assertions

### Locator Strategies Used

* getByRole()
* getByText()
* getByLabel()
* getByPlaceholder()
* CSS Selectors
* XPath

### Assertions Used

* toBeVisible()
* toHaveText()
* toBeEnabled()
* toHaveURL()
* toContainText()

### Assignment Completed

### 🔐 Login Test Suite

#### Test Case 1 – Verify Login Page UI

* Username field visible
* Password field visible
* Login button visible

#### Test Case 2 – Successful Login

* Enter valid credentials
* Verify dashboard page

#### Test Case 3 – Invalid Login

* Enter invalid credentials
* Verify error message

---

## ✅ Day 3 – User Actions, Forms & Waits

### Topics Practiced

* Input fields
* Dropdowns
* Checkboxes
* Radio buttons
* File Upload
* Auto Waits
* Explicit Waits
* waitForResponse()
* waitForLoadState()

### Assignment Completed

### 📝 Registration Form Automation

* Enter First Name
* Enter Last Name
* Enter Email
* Select Country
* Select Gender
* Accept Terms
* Upload File
* Submit Form

### Validation

* Success message verification
* Form submission confirmation

---

# ▶️ How to Run the Project

## Install Dependencies

```bash
npm install
```

---

## Run All Tests

```bash
npx playwright test
```

---

## Run Specific Test File

```bash
npx playwright test tests/example.spec.js
```

---

## Run Tests in UI Mode

```bash
npx playwright test --ui
```

---

## Open Playwright HTML Report

```bash
npx playwright show-report
```

---

# 🌐 Supported Browsers

* Chromium
* Firefox
* WebKit

---

# 📊 Features Implemented

✅ Cross-browser testing
✅ UI validations
✅ Assertions
✅ Form handling
✅ File upload
✅ Dynamic waits
✅ Login automation
✅ Registration automation

---

# 🎯 Learning Goals

* Build strong Playwright fundamentals
* Understand real-world automation workflows
* Learn automation best practices
* Improve debugging and test stability
* Prepare for QA Automation projects

---

# 👨‍💻 Author

## Dhyey Chauhan

Aspiring QA Automation Engineer
Learning Playwright & Modern Test Automation

---

# ⭐ Future Enhancements

* Page Object Model (POM)
* Data-Driven Testing
* API Testing
* CI/CD Integration
* GitHub Actions
* Advanced Reporting
* Framework Design

---

# 📌 Note

This repository is created for learning and practice purposes while exploring Playwright automation testing.
