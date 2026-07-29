/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q13
   ============================================================= */

// ---- QUESTION ----
// Which shadowing mistakes actually bite in real code?

// ---- EXPLANATION ----
// Trap one: a let that shadows an outer name puts the whole block in a temporal
// dead zone, so reading the name above the inner declaration throws instead of
// falling back to the outer value.
// Trap two: var does not shadow inside a plain block at all, so an "inner" var
// simply overwrites the outer one for the rest of the function.
// Trap three: a parameter is a binding too, so a same-named parameter shadows
// the outer value for the whole function body.
// Shadowing is a feature, but only when it is deliberate and the inner scope is
// short.
// The fix is almost always a clearer name rather than a cleverer scope.

// ---- CODE ----
const accountTier = "standard";
{
  try {
    console.log(accountTier);
  } catch (error) {
    console.log("trap 1, shadowed name in its dead zone ->", error.constructor.name + ":", error.message);
  }
  const accountTier = "premium";
  console.log("trap 1, after the inner declaration:", accountTier);
}
console.log("trap 1, outer value survives:", accountTier);

function varDoesNotShadowBlocks() {
  var accountMode = "standard";
  {
    var accountMode = "premium";
  }
  return accountMode;
}
console.log("trap 2, var overwrote the outer one:", varDoesNotShadowBlocks());

const currency = "INR";
function formatPrice(amount, currency) {
  return currency + " " + amount;
}
console.log("trap 3, parameter shadows the outer const:", formatPrice(250, "USD"));
console.log("trap 3, outer const unchanged:", currency);

// ---- OUTPUT ----
// trap 1, shadowed name in its dead zone -> ReferenceError: Cannot access 'accountTier' before initialization
// trap 1, after the inner declaration: premium
// trap 1, outer value survives: standard
// trap 2, var overwrote the outer one: premium
// trap 3, parameter shadows the outer const: USD 250
// trap 3, outer const unchanged: INR

// ---- ANSWER ----
// Shadowing bites when a block-level let creates a dead zone above itself, when
// var overwrites instead of shadowing, and when a parameter silently hides an
// outer name.
