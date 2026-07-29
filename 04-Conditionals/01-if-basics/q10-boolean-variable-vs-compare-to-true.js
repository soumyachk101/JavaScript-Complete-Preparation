/* =============================================================
   04-Conditionals / 01-if-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// Should you write `if (isLoggedIn)` or `if (isLoggedIn === true)`, and
// when does the difference between the two actually matter?

// ---- BEKKHA (Bangla) ----
// Value ta jodi sotti boolean hoy, dutoi ek kaj kore - direct lekha porishkar.
// Kintu value boolean na hole difference boro hoye jay.
// "yes" truthy, tai if ("yes") cholé; kintu "yes" === true false, karon type alada.
// === true likhle tumi truthy check hariye felcho, seta prai somoy i bug.
// Boolean(value) diye check kore dekho kon ta truthy ar kon ta sotti true.

// ---- CODE ----
const isLoggedIn = true;
const hasPremium = "yes";

if (isLoggedIn) {
  console.log("Direct boolean use -> ei ta best way");
}

if (isLoggedIn === true) {
  console.log("=== true likheo cholé, kintu extra lekha");
}

if (hasPremium) {
  console.log("hasPremium truthy -> block chollo");
}

if (hasPremium === true) {
  console.log("Ei line chhapbe na, string 'yes' true noy");
}

console.log("hasPremium === true ->", hasPremium === true);
console.log("Boolean(hasPremium) ->", Boolean(hasPremium));

// ---- OUTPUT ----
// Direct boolean use -> ei ta best way
// === true likheo cholé, kintu extra lekha
// hasPremium truthy -> block chollo
// hasPremium === true -> false
// Boolean(hasPremium) -> true

// ---- UTTOR (short answer) ----
// Boolean variable holé sudhu if (isLoggedIn) lekho, === true dorkar nei.
// Non-boolean value-te === true truthy check bhenge dey.
