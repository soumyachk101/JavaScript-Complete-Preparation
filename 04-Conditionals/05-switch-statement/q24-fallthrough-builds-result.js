/* =============================================================
   04-Conditionals / 05-switch-statement / Q24
   ============================================================= */

// ---- QUESTION ----
// How can deliberate fallthrough be used to build up a result, so that a higher
// plan automatically collects all the features of the lower plans?

// ---- EXPLANATION ----
// With fallthrough, every case below the matched one runs too.
// So if plans are arranged from highest to lowest, starting at the top,
// all the lower features automatically get added -> a "cumulative" pattern.
// A break only goes after the last case, no break in between.
// This pattern is powerful, but it should be commented for readability.

// ---- CODE ----
function listFeatures(planName) {
  const featureList = [];
  switch (planName) {
    case "elite":
      featureList.push("priority support");
    // fallthrough (intentional)
    case "pro":
      featureList.push("advanced reports");
    // fallthrough (intentional)
    case "basic":
      featureList.push("basic dashboard");
      break;
    default:
      featureList.push("no features");
  }
  return featureList;
}

for (const planName of ["basic", "pro", "elite", "trial"]) {
  console.log(planName, "->", listFeatures(planName).join(" + "));
}

// ---- OUTPUT ----
// basic -> basic dashboard
// pro -> advanced reports + basic dashboard
// elite -> priority support + advanced reports + basic dashboard
// trial -> no features

// ---- ANSWER ----
// Without a break, every case below the match runs too, so the result builds up.
// Placing the highest plan on top means all the lower plans' features get added automatically.
