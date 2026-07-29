/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is `[] == false` true while `Boolean([])` is also true, and what does
// this reveal about the difference between loose equality and truthiness?

// ---- BEKKHA (Bangla) ----
// Eta duito ALADA niyom, ek jinis noy.
// Truthiness: object mattroi truthy -> Boolean([]) = true.
// Loose equality (==): duito side-ke primitive-e convert kore compare kore.
// [] == false -> false hoy 0, [] hoy "" (empty string), "" hoy 0 -> 0 == 0 -> true.
// Tai ek-i value ek somoy truthy abar == false-eo soman - kono contradiction noy.
// Ei jonno-i sob somoy === use korte bola hoy.

// ---- CODE ----
const emptyList = [];

console.log("Boolean(emptyList) =", Boolean(emptyList));
console.log("emptyList == false ->", emptyList == false);
console.log("emptyList === false ->", emptyList === false);

console.log("Step 1: String(emptyList) =", JSON.stringify(String(emptyList)));
console.log("Step 2: Number(String(emptyList)) =", Number(String(emptyList)));
console.log("Step 3: Number(false) =", Number(false));
console.log("Step 4: 0 == 0 ->", 0 == 0);

if (emptyList) {
  console.log("if (emptyList) -> truthy tai block chollo");
}
if (emptyList == false) {
  console.log("emptyList == false -> eta-o true! duita alada niyom");
}

console.log('"" == false ->', "" == false);
console.log("[0] == false ->", [0] == false);
console.log("[1] == true ->", [1] == true);

// ---- OUTPUT ----
// Boolean(emptyList) = true
// emptyList == false -> true
// emptyList === false -> false
// Step 1: String(emptyList) = ""
// Step 2: Number(String(emptyList)) = 0
// Step 3: Number(false) = 0
// Step 4: 0 == 0 -> true
// if (emptyList) -> truthy tai block chollo
// emptyList == false -> eta-o true! duita alada niyom
// "" == false -> true
// [0] == false -> true
// [1] == true -> true

// ---- UTTOR (short answer) ----
// Truthiness ar == duito alada niyom: object truthy, kintu == age primitive-e convert kore.
// Tai [] truthy hoyeo [] == false true; ei confusion eratey sob somoy === use koro.
