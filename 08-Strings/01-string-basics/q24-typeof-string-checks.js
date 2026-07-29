/* =============================================================
   08-Strings / 01-string-basics / Q24
   ============================================================= */

// ---- QUESTION ----
// What is the most reliable way to check whether a value is really a string?

// ---- BEKKHA (Bangla) ----
// typeof value === "string" holo standard check, ar eta ""-er jonno-o
// thik kaj kore karon typeof falsy-truthy dekhe na.
// Kintu new String() diye banano object-e typeof dey "object", tai
// oi rare case dhorte hole instanceof ba typeof-er sathe OR lagbe.
// Trap holo: if (value) diye check korle "" ke string-i mane hoy na,
// ar number ba array-o accidentally pass kore jete pare.

// ---- CODE ----
const testValues = ["", "hello", 5, true, null, undefined, [], new String("wrapped")];

for (const testValue of testValues) {
  console.log(
    "value ->", JSON.stringify(testValue),
    "| typeof ->", typeof testValue,
    "| is string? ->", typeof testValue === "string"
  );
}

console.log('typeof "" === "string" ->', typeof "" === "string");
console.log("wrapper dhorte instanceof ->", new String("wrapped") instanceof String);

// ---- OUTPUT ----
// value -> "" | typeof -> string | is string? -> true
// value -> "hello" | typeof -> string | is string? -> true
// value -> 5 | typeof -> number | is string? -> false
// value -> true | typeof -> boolean | is string? -> false
// value -> null | typeof -> object | is string? -> false
// value -> undefined | typeof -> undefined | is string? -> false
// value -> [] | typeof -> object | is string? -> false
// value -> "wrapped" | typeof -> object | is string? -> false
// typeof "" === "string" -> true
// wrapper dhorte instanceof -> true

// ---- UTTOR (short answer) ----
// typeof value === "string" use koro; new String() object dhorte instanceof lagbe.
