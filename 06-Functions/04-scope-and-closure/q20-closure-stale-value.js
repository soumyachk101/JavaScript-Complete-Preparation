/* =============================================================
   06-Functions / 04-scope-and-closure / Q20
   ============================================================= */

// ---- QUESTION ----
// When does a closure hold a stale value, and how is capturing a parameter different from capturing an outer variable?

// ---- EXPLANATION ----
// A closure references a variable, but a function parameter takes a COPY at call time.
// So if you capture a parameter, the closure will show the old (stale) value even after the original changes.
// On the other hand, capturing an outer let variable means the closure always sees the latest value.
// Common bug: a config value was passed into a function earlier, later the
// config was updated, but the callback still uses the old value.
// Fix: capture the variable/object reference if you want the latest value, capturing the parameter as a copy is fine for a snapshot.

// ---- CODE ----
let productPrice = 100;

function createStaleReporter(capturedPrice) {
  return function reportPrice() {
    return capturedPrice;
  };
}

function createLiveReporter() {
  return function reportPrice() {
    return productPrice;
  };
}

const staleReporter = createStaleReporter(productPrice);
const liveReporter = createLiveReporter();

console.log("before change, stale ->", staleReporter());
console.log("before change, live ->", liveReporter());

productPrice = 500;

console.log("after change, stale ->", staleReporter());
console.log("after change, live ->", liveReporter());

const settingsObject = { theme: "dark" };

function createSettingsReader(settingsReference) {
  return function readTheme() {
    return settingsReference.theme;
  };
}

const readTheme = createSettingsReader(settingsObject);
console.log("object theme before ->", readTheme());
settingsObject.theme = "light";
console.log("object theme after mutation ->", readTheme());

// ---- OUTPUT ----
// before change, stale -> 100
// before change, live -> 100
// after change, stale -> 100
// after change, live -> 500
// object theme before -> dark
// object theme after mutation -> light

// ---- ANSWER ----
// Capturing a parameter gives the closure a stale snapshot; capturing the variable itself gets the latest value.
// For objects, the reference stays the same, so mutations are visible.
