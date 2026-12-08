# Lecture 12.6: Lab: test suite for the app (solution)

## [Test the due date calculator](atf-step-test-the-due-date-calculator.js)

- Where: ATF step: Run Server Side Script
- **Key Idea:** A fixed Friday, in your time zone, plus one day
- **Key Idea:** Expect Monday, read back in the same zone
- **Best Practice:** Pure logic, no records: fast and reliable

## Solution: security: Beth sees only her own

- **1. Setup**: Abel and Beth each insert one
- **2. Her request**: As Beth, enforce security: found
- **3. Abel's request**: As Beth: no records match
- **Why**: Read ACL from section 8

## Solution: the suite: Run it all

- **Suite**: Help Desk Plus: all tests
- **Run**: Client test runner open, run suite
- **Coverage**: Check the red lines, add tests
- _Run it before every commit in section 13_
