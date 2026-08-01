/* =============================================================
   03-Operators / 04-logical-and-others / Q25
   ============================================================= */

// ---- QUESTION ----
// How do short-circuiting tools combine to read deeply nested, possibly-missing
// data without ever crashing?

// ---- EXPLANATION ----
// &&, ?., and ?? each solve one piece of the same problem: && guards a single
// step, ?. guards a whole chain of steps at once, and ?? supplies the final
// fallback so the caller always gets a usable value instead of undefined.
// In real code - an API response, a config file, a DOM query result - any link
// in a chain can be missing, and reaching through it with plain dots throws the
// moment one link is null or undefined.
// Putting ?. on every link and ?? at the end turns a crash-prone chain into one
// line that always evaluates to something safe to use.

// ---- CODE ----
function getFirstReviewScore(product) {
  // A single unguarded chain would throw for any missing link below.
  return product?.reviews?.[0]?.score ?? "No score yet";
}

const fullyLoadedProduct = { reviews: [{ score: 4.5 }] };
const productWithNoReviews = { reviews: [] };
const productWithNullReviews = { reviews: null };
const productWithNoReviewsField = {};

console.log("full data      :", getFirstReviewScore(fullyLoadedProduct));
console.log("empty array    :", getFirstReviewScore(productWithNoReviews));
console.log("null reviews   :", getFirstReviewScore(productWithNullReviews));
console.log("missing field  :", getFirstReviewScore(productWithNoReviewsField));
console.log("undefined input:", getFirstReviewScore(undefined));

// The old way, combining plain && guards - more verbose, same intent.
function getFirstReviewScoreOldWay(product) {
  const score = product && product.reviews && product.reviews[0] && product.reviews[0].score;
  return score === undefined || score === null ? "No score yet" : score;
}
console.log("old-way equivalent:", getFirstReviewScoreOldWay(productWithNullReviews));

// Without any guard at all, this throws.
try {
  console.log(productWithNoReviewsField.reviews[0].score);
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// ---- OUTPUT ----
// full data      : 4.5
// empty array    : No score yet
// null reviews   : No score yet
// missing field  : No score yet
// undefined input: No score yet
// old-way equivalent: No score yet
// caught: TypeError: Cannot read properties of undefined (reading '0')

// ---- ANSWER ----
// ?. guards every step of a chain from crashing and ?? supplies the final
// fallback, replacing a long chain of && guards with one safe expression.
