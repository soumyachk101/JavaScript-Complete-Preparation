/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you reference "the global object" in a way that works the same in
// Node, browsers, and web workers, without checking which environment you
// are in?

// ---- EXPLANATION ----
// Before `globalThis`, each environment had its own name for the global
// object: `window` (or `self`) in browsers, `global` in Node, `self` in
// workers - code that needed to run everywhere had to feature-detect which
// one existed. `globalThis` is a single standard property that always
// refers to the global object, regardless of environment, removing that
// detection dance entirely.

// ---- CODE ----
console.log("typeof globalThis ->", typeof globalThis);
console.log("globalThis is the Node global object?", globalThis === global);

globalThis.sharedCounter = 0;
globalThis.sharedCounter += 1;
console.log("value stored on globalThis ->", globalThis.sharedCounter);
console.log("also visible as a bare global ->", typeof sharedCounter, sharedCounter);

// ---- OUTPUT ----
// typeof globalThis -> object
// globalThis is the Node global object? true
// value stored on globalThis -> 1
// also visible as a bare global -> number 1

// ---- ANSWER ----
// `globalThis` is the one standard, environment-independent name for the
// global object, replacing the old window/global/self guessing game.
