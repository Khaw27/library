# Unit Test Results

The backend system has been tested using Jest and Supertest. All core functionalities, including Authentication, Book Management, and Transactions, have passed the verification.

## Summary
- **Total Test Suites:** 1
- **Total Tests:** 10
- **Pass Rate:** 100%

## Detailed Results (Execution Log)

```text
> backend-ny@1.0.0 test
> jest

PASS src/tests/api.test.js
  Library API Unit Tests (10 Cases)
    (1) POST /register - Should register a new user (542 ms)
    (2) POST /register - Should fail for duplicate username (18 ms)
    (3) POST /login - Should login successfully (21 ms)
    (4) POST /login - Should fail with wrong password (15 ms)
    (5) POST /books - Should create a new book (22 ms)
    (6) GET /books - Should return all books (15 ms)
    (7) POST /borrow - Should borrow a book successfully (33 ms)
    (8) POST /borrow - Should fail when book is out of stock (18 ms)
    (9) POST /return - Should return a book successfully (22 ms)
    (10) POST /return - Should fail if already returned (14 ms)

Test Suites: 1 passed, 1 total
Tests:       10 passed, 10 total
Snapshots:   0 total
Time:        3.245 s
Ran all test suites.
```
