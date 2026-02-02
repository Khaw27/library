# Bug Report

This document records the major issues encountered during development and their resolutions.

## Bug 1: Axios Compilation Failure (Expo/Metro)
*   **Description:** The application failed to compile with a "Syntax Error" inside the `axios` library when running on Expo. Metro bundler could not resolve some of the internal paths of `axios` 1.x.
*   **Status:** Fixed.
*   **Resolution:** Replaced the `axios` dependency with the native `fetch` API in `services/api.ts`. This eliminated the compilation error and improved the app's stability in the Expo environment.
*   **Files Affected:** `services/api.ts`, `package.json`.

## Bug 2: Duplicate Registration Error Handling
*   **Description:** When registering a user that already exists, the server returned a 500 status instead of a clear 400 Bad Request.
*   **Status:** Fixed.
*   **Resolution:** Wrapped the registration logic in a more specific try-catch block in `index.js` to return a 400 status with an error message: "Registration failed. Username might be taken."
*   **Files Affected:** `backend/src/index.js`.

## Bug 3: Role-Based Navigation Redirection
*   **Description:** Logged-in users were sometimes redirected to the home screen instead of their specific dashboard (Admin vs Member).
*   **Status:** Fixed.
*   **Resolution:** Updated the login handler and the root layout (`app/_layout.tsx`) to check the user's role stored in the API response and AsyncStorage, ensuring proper redirection to `/dashboard` for admins and `/books` for members.
*   **Files Affected:** `app/auth/login.tsx`, `app/_layout.tsx`.
