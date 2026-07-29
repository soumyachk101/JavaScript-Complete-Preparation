/* =============================================================
   08-Strings / 05-split-join-templates / Q05
   ============================================================= */

// ---- QUESTION ----
// What does the second argument of split(separator, limit) actually do?

// ---- EXPLANATION ----
// limit just says how many elements to keep — the rest is dropped
// entirely, not merged into the last element. It works like a slice.
// Trap: don't assume "the rest gets attached to the last item" — it's just
// lost. If you need the remainder, split without a limit, then slice + join.

// ---- CODE ----
const dateText = "2026-07-29-extra-part";
const fullParts = dateText.split("-");
const limitedParts = dateText.split("-", 3);

console.log("full split      :", JSON.stringify(fullParts));
console.log("with limit 3    :", JSON.stringify(limitedParts));
console.log("with a limit, the rest is:", "dropped");
console.log("way to keep the rest:", JSON.stringify(fullParts.slice(3).join("-")));

// ---- OUTPUT ----
// full split      : ["2026","07","29","extra","part"]
// with limit 3    : ["2026","07","29"]
// with a limit, the rest is: dropped
// way to keep the rest: "extra-part"

// ---- ANSWER ----
// limit keeps only the first N elements; the rest is dropped entirely.
