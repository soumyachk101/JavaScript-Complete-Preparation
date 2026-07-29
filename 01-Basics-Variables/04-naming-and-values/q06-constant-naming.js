/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q06
   ============================================================= */

// ---- QUESTION ----
// Should every const be written in UPPER_SNAKE_CASE?

// ---- EXPLANATION ----
// No. UPPER_SNAKE_CASE is reserved for hard-coded configuration values that
// are known before the program runs - tax rates, limits, API URLs.
// A const whose value is computed at runtime (a fetched user, a calculated
// total) stays in normal camelCase, even though it is never reassigned.

// ---- CODE ----
const MAX_LOGIN_ATTEMPTS = 3;          // fixed config, known in advance
const API_BASE_URL = "https://example.com/api";

const currentUser = { name: "Soumya" };   // computed at runtime -> camelCase
const cartTotal = 250 * 3;                // computed -> camelCase

console.log("config:", MAX_LOGIN_ATTEMPTS, API_BASE_URL);
console.log("runtime values:", currentUser.name, cartTotal);

// ---- OUTPUT ----
// config: 3 https://example.com/api
// runtime values: Soumya 750

// ---- ANSWER ----
// Only for fixed, hard-coded configuration; runtime consts stay camelCase.
