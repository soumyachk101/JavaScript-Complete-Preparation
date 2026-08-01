/* =============================================================
   12-ES6-Features / 04-destructuring / Q24
   ============================================================= */

// ---- QUESTION ----
// If a default value is a function call, does that function run on every
// destructuring, or only when its default is actually needed?

// ---- EXPLANATION ----
// A default expression is only evaluated when the matching value is undefined
// - if the property or position already has a real value, the default
// expression is never touched at all, function call or not.
// This is "lazy" evaluation: JavaScript does not pre-compute every default up
// front and then decide whether to use it, it decides first and only then
// runs the expression it needs.
// It matters for anything with a side effect or a cost - logging, a network
// call, a random value, an expensive computation - because writing it as a
// default does not mean paying for it on every destructuring.
// The trap is assuming a default with a side effect always fires "just in
// case"; a present value, even a cheap one like 0 or "", skips the default
// expression completely and its side effect never happens.

// ---- CODE ----
let sideEffectCallCount = 0;

function generateGuestId() {
  sideEffectCallCount += 1;
  console.log("generateGuestId() ran");
  return `guest-${sideEffectCallCount}`;
}

// property is present - the default expression must NOT run
const suppliedUser = { userId: "user-42" };
const { userId: presentUserId = generateGuestId() } = suppliedUser;
console.log("present userId:", presentUserId);
console.log("side effect calls so far:", sideEffectCallCount);

// property is missing - the default expression MUST run this time
const anonymousUser = {};
const { userId: missingUserId = generateGuestId() } = anonymousUser;
console.log("missing userId:", missingUserId);
console.log("side effect calls so far:", sideEffectCallCount);

// same laziness applies to array positions
function generateFallbackScore() {
  sideEffectCallCount += 1;
  console.log("generateFallbackScore() ran");
  return 0;
}
const [firstScore = generateFallbackScore()] = [88];
console.log("present array slot:", firstScore);
console.log("side effect calls so far:", sideEffectCallCount);

const [secondScore = generateFallbackScore()] = [];
console.log("missing array slot:", secondScore);
console.log("side effect calls so far:", sideEffectCallCount);

// ---- OUTPUT ----
// present userId: user-42
// side effect calls so far: 0
// generateGuestId() ran
// missing userId: guest-1
// side effect calls so far: 1
// present array slot: 88
// side effect calls so far: 1
// generateFallbackScore() ran
// missing array slot: 0
// side effect calls so far: 2

// ---- ANSWER ----
// A default expression only runs when its value is actually undefined; a
// present value - even 0 or "" - skips the expression entirely, so a default
// with a side effect fires only on the calls that truly need it.
