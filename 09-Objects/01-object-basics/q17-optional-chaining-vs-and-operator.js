/* =============================================================
   09-Objects / 01-object-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// How is `a && a.b` different from `a?.b` when `a` is 0 or an empty string?

// ---- EXPLANATION ----
// The old style was writing a && a.b. But && stops at ANY falsy value (0,
// "", false) and returns that falsy value — not undefined.
// ?. only checks for null and undefined, and continues working on every
// other falsy value.
// So when count is 0 or the name is "", && gives the wrong answer, while ?. stays correct.

// ---- CODE ----
const statsHolder = {
  visitorCount: 0,
  label: "",
};

console.log("count with && =", statsHolder.visitorCount && statsHolder.visitorCount.toFixed(2));
console.log("count with ?. =", statsHolder.visitorCount?.toFixed(2));
console.log("label with && =", statsHolder.label && statsHolder.label.length);
console.log("label with ?. =", statsHolder.label?.length);

// ---- OUTPUT ----
// count with && = 0
// count with ?. = 0.00
// label with && = 
// label with ?. = 0

// ---- ANSWER ----
// && stops at any falsy value, ?. only stops at null/undefined — so ?. is more correct.
