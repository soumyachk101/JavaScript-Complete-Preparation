/* =============================================================
   06-Functions / 04-scope-and-closure / Q20
   ============================================================= */

// ---- QUESTION ----
// When does a closure hold a stale value, and how is capturing a parameter different from capturing an outer variable?

// ---- BEKKHA (Bangla) ----
// Closure variable ke reference kore, kintu function parameter ta call er somoy ekta COPY nite ney.
// Tai parameter capture korle pore original change hole o closure purano (stale) value i dekhabe.
// Ulto dike bairer let variable capture korle closure sob somoy latest value dekhe.
// Common bug: config value function e pathiye dewa hoyeche age, pore config update holo, kintu callback purano value use kore.
// Fix: latest chaile variable/object reference capture koro, snapshot chaile parameter copy i thik.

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

// ---- UTTOR (short answer) ----
// Parameter capture kore closure snapshot rakhe (stale), variable capture korle latest value pay.
// Object hole reference same thake, tai mutation dekha jay.
