<<<<<<< HEAD
# Factorial Calculator — Automation Test Suite

Playwright automation tests for the Factorial Calculator application at:
**http://qainterview.pythonanywhere.com**

This test suite was created as part of a QA Engineer assessment covering
manual exploratory testing, test case documentation, and test automation.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright](https://playwright.dev/) | Browser automation framework |
| JavaScript | Test scripting language |
| Node.js | Runtime environment |

---

## 📁 Project Structure
```
factorial-tests/
├── factorial.spec.js      # Part 3 — 21 main test cases
├── additional.spec.js     # Part 4 — 3 additional test scenarios
├── playwright.config.js   # Playwright configuration
└── README.md              # This file
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16 or higher
- npm

### Install dependencies
```bash
npm install
npx playwright install
```

---

## 🚀 Running the Tests

### Run all tests
```bash
npx playwright test
```

### Run Part 3 tests only
```bash
npx playwright test factorial.spec.js
```

### Run Part 4 additional tests only
```bash
npx playwright test additional.spec.js
```

### Run with browser visible
```bash
npx playwright test --headed
```

### Run with full test report
```bash
npx playwright test --reporter=html
npx playwright show-report
```

---

## 📊 Test Results Summary

### Part 3 — factorial.spec.js (21 Tests)

| Result | Count |
|--------|-------|
| ✅ Passed | 15 |
| ❌ Failed (bugs confirmed) | 6 |
| **Total** | **21** |

### Part 4 — additional.spec.js (3 Tests)

| Result | Count |
|--------|-------|
| ✅ Passed | 3 |
| ❌ Failed | 0 |
| **Total** | **3** |

---

## 🧪 Test Cases Covered

### Part 3 — Main Test Suite

| TC ID | Test | Result |
|-------|------|--------|
| TC-001 | Page loads and all UI elements visible | ✅ PASS |
| TC-002 | Factorial of 5 returns 120 | ✅ PASS |
| TC-003 | Factorial of 0 returns 1 | ✅ PASS |
| TC-004 | Factorial of 1 returns 1 | ✅ PASS |
| TC-005 | Factorial of 10 returns 3,628,800 | ✅ PASS |
| TC-006 | Negative input shows validation message | ❌ FAIL — BUG-002 |
| TC-007 | Decimal input shows validation message | ✅ PASS |
| TC-008 | Alphabetic input shows validation message | ✅ PASS |
| TC-009 | Special characters shows validation message | ✅ PASS |
| TC-010 | Empty input shows validation message | ✅ PASS |
| TC-011 | Large number 1000 shows graceful message | ❌ FAIL — BUG-007 |
| TC-012 | About link navigates to correct page | ✅ PASS |
| TC-013 | Terms and Conditions link navigates to /terms | ❌ FAIL — BUG-004 |
| TC-014 | Privacy link navigates to /privacy | ❌ FAIL — BUG-004 |
| TC-015 | Copyright shows correct year on home page | ❌ FAIL — BUG-003 |
| TC-016 | Copyright consistent across all pages | ✅ PASS |
| TC-017 | Browser tab title is spelled correctly | ❌ FAIL — BUG-001 |
| TC-018 | Application enforces HTTPS | ✅ PASS |
| TC-019 | Enter key submits form | ✅ PASS |
| TC-020 | Factorial of 2 returns 2 | ✅ PASS |
| TC-021 | Factorial of 20 returns correct result | ✅ PASS |

### Part 4 — Additional Tests

| TC ID | Test | Result |
|-------|------|--------|
| ADD-001 | Form validation styling — border turns red | ✅ PASS |
| ADD-002 | Factorial of 12 returns 479,001,600 | ✅ PASS |
| ADD-003 | API call correct headers and parameters | ✅ PASS |

---

## 🐛 Bugs Confirmed by Automation

| Bug ID | TC | Description | Severity |
|--------|----|-------------|----------|
| BUG-001 | TC-017 | Title reads 'Factoriall' — extra L | Low |
| BUG-002 | TC-006 | Negative input returns silent failure | High |
| BUG-003 | TC-015 | Copyright year shows 2026-2026 | Low |
| BUG-004 | TC-013, TC-014 | Terms and Privacy links are swapped | High |
| BUG-007 | TC-011 | Large number input returns silent failure | Medium |

---

## 👤 Author

QA Engineer Assessment
March 2026
=======
# factorial-automation-tests
Playwright automation tests for the Factorial Calculator QA assessment
>>>>>>> afae62f12872b6e7c4757b5e18c9bcf00caef65f
