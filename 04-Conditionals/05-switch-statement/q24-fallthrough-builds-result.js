/* =============================================================
   04-Conditionals / 05-switch-statement / Q24
   ============================================================= */

// ---- QUESTION ----
// How can deliberate fallthrough be used to build up a result, so that a higher
// plan automatically collects all the features of the lower plans?

// ---- BEKKHA (Bangla) ----
// Fallthrough-e match kora case theke shuru kore niche-r sob case cholé.
// Tai plan gulo boro theke choto sajiye rakhle upore theke jodi shuru koro,
// niche-r sob feature apne apni jog hoye jabe -> "cumulative" pattern.
// Sudhu sesh case-er por break, majhe kono break rakha jabe na.
// Ei pattern shokti-shali kintu porar somoy comment likhe rakha uchit.

// ---- CODE ----
function listFeatures(planName) {
  const featureList = [];
  switch (planName) {
    case "elite":
      featureList.push("priority support");
    // fallthrough (icche kore)
    case "pro":
      featureList.push("advanced reports");
    // fallthrough (icche kore)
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
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Break na dile match-er por niche-r sob case cholé, tai result jomte thake.
// Boro plan upore rakhle choto plan-er sob feature apne apni jog hoy.
