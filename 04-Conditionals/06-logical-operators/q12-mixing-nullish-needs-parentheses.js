/* =============================================================
   04-Conditionals / 06-logical-operators / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens when you write `??` directly next to `||` or `&&` without
// parentheses, and how do you write it correctly?

// ---- BEKKHA (Bangla) ----
// JS niyom kore diyeche: ?? ke || ba && er sathe direct mishano jabe na.
// Kono default precedence nei, tai engine SyntaxError diye thamiye dey.
// Ei error parse-time-e hoy, tai normal try / catch take dhorte pare na -
// niche eval() diye string-er bhitor rekhe dekhano hoyeche.
// Thik upay: bracket diye bujhiye dao ke age.

// ---- CODE ----
try {
  eval('const mixedValue = null ?? "fallback" || "other";');
  console.log("eval chollo - ei line asha kori na");
} catch (error) {
  console.log("error name =", error.name);
  console.log("mane: ?? ar || direct mishano jay na");
}

// Thik version 1: ?? age
const firstWay = (null ?? "fallback") || "other";
console.log("(null ?? 'fallback') || 'other' =", firstWay);

// Thik version 2: || age
const secondWay = null ?? ("" || "other");
console.log("null ?? ('' || 'other')         =", secondWay);

console.log("bracket bodlano-te result-o bodlalo ->", firstWay !== secondWay);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// ?? ke || ba && er sathe bracket chhara likhle SyntaxError hoy.
// Bracket diye kon ta age cholbe ta nije bole dao.
