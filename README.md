# SauceDemo Test Plan: Login to Checkout

**App:** https://www.saucedemo.com

## Objective
Check that a shopper can log in, manage a cart and complete an order, and that bad input is handled.

## In scope
Login, add/remove cart items, cart persistence, checkout form, order overview, order completion, basic keyboard and label checks.

## Out of scope
Real payments, product sorting and filtering, product detail pages, menu links, performance, load and security testing, API testing, mobile devices, cross-browser testing.

## Test environment
Browser: Chrome | OS: Windows 11 | Date: 28 December 2026

## Test data
Password for all accounts: `secret_sauce`. Accounts: `standard_user`, `locked_out_user`, `problem_user` (intentionally buggy demo account).

## Priority
High: blocks purchase or access. Medium: wrong behaviour with a workaround. Low: cosmetic or unlikely.

## Pass/fail criteria
A case passes only if the actual result matches the expected result written before execution. A failure counts as a bug after it reproduces twice from a fresh session. Where the site documents no rule, the expected result reflects normal e-commerce behaviour.

## Entry and exit
Start when the site loads and test accounts work. Finish when every case is Pass, Fail or Blocked and every Fail has a bug report.

## Files
- `saucedemo_test_results.xlsx`: test cases, results, summary, bug reports
- `checkout.spec.js`: Playwright automated tests

## Running the automated tests
    npm init -y
    npm i -D @playwright/test
    npx playwright install chromium
    npx playwright test --headed

## Results
Total: 21 | Pass: 14 | Fail: 7 | Blocked: 0
Risk assessment: Checkout is the riskiest area: it accepts empty carts and invalid details, so more validation defects are likely there.
## Internship

This project was built during the remote [QA internship](https://www.skill-me-intern.in/internships/software-testing-qa?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe QA internship](https://img.shields.io/static/v1?label=SkillMe&message=QA%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4001)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4001
