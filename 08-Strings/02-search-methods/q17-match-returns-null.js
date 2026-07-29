/* =============================================================
   08-Strings / 02-search-methods / Q17
   ============================================================= */

// ---- QUESTION ----
// What happens when match() finds nothing, and how do you handle it safely?

// ---- BEKKHA (Bangla) ----
// Match na pele match() empty array noy -- null return kore.
// null-e [0] ba .length chaile TypeError hoy, program crash kore.
// Trap: onek code sorasori result.length likhe -- production-e ei bug bhange.
// Safe way: || [] diye fallback dao, othoba optional chaining ?. use koro.

// ---- CODE ----
const cityLine = "Dhaka is busy today";
const digitMatch = cityLine.match(/[0-9]+/);

console.log("line ->", cityLine);
console.log("raw result ->", digitMatch);

try {
  console.log("unsafe access ->", digitMatch[0]);
} catch (matchError) {
  console.log("error caught ->", matchError.message);
}

const safeMatches = cityLine.match(/[0-9]+/g) || [];
console.log("safe array ->", safeMatches);
console.log("safe length ->", safeMatches.length);
console.log("optional chaining ->", digitMatch?.[0]);

// ---- OUTPUT ----
// line -> Dhaka is busy today
// raw result -> null
// error caught -> Cannot read properties of null (reading '0')
// safe array -> []
// safe length -> 0
// optional chaining -> undefined

// ---- UTTOR (short answer) ----
// Match na pele null ashe; || [] ba ?. diye guard na dile TypeError hobe.
