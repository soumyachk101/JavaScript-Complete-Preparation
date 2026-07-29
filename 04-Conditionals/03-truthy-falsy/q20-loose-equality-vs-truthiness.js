/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is `[] == false` true while `Boolean([])` is also true, and what does
// this reveal about the difference between loose equality and truthiness?

// ---- EXPLANATION ----
// These are two SEPARATE rules, not the same thing.
// Truthiness: every object is truthy -> `Boolean([]) = true`.
// Loose equality (==): converts both sides to primitives and compares.
// `[] == false` -> false becomes 0, [] becomes "" (empty string), "" becomes 0 -> `0 == 0` -> true.
// So the same value can be truthy AND equal to false with == at the same time - no contradiction.
// This is exactly why you're always told to use ===.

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
  console.log("if (emptyList) -> truthy so the block ran");
}
if (emptyList == false) {
  console.log("emptyList == false -> this is also true! Two different rules");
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
// if (emptyList) -> truthy so the block ran
// emptyList == false -> this is also true! Two different rules
// "" == false -> true
// [0] == false -> true
// [1] == true -> true

// ---- ANSWER ----
// Truthiness and == are two different rules: objects are truthy, but == converts to primitives first.
// So [] is truthy yet [] == false is true; use === always to avoid this confusion.
