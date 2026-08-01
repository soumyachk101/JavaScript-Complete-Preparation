/* =============================================================
   14-Error-Handling / 07-defensive-code / Q04
   ============================================================= */

// ---- QUESTION ----
// How does optional chaining protect you when a nested property may be missing
// or null?

// ---- EXPLANATION ----
// Reading a property of null or undefined throws a TypeError and stops the
// whole function.
// The `?.` operator short-circuits instead: if the value on the left is null or
// undefined, the whole expression evaluates to undefined and nothing throws.
// The trap is that undefined is still not a useful value to print, so pair
// `?.` with a default via `??`.

// ---- CODE ----
const userProfiles = [
  { name: "Ada", address: { city: "London" } },
  { name: "Bob" },
  { name: "Cleo", address: null },
];

try {
  const cityWithoutGuard = userProfiles[2].address.city;
  console.log("never reached:", cityWithoutGuard);
} catch (error) {
  console.log("without optional chaining:", error.name);
}

for (const profile of userProfiles) {
  console.log(profile.name, "->", profile.address?.city ?? "unknown city");
}

console.log("chained result type when missing:", typeof userProfiles[1].address?.city);

// ---- OUTPUT ----
// without optional chaining: TypeError
// Ada -> London
// Bob -> unknown city
// Cleo -> unknown city
// chained result type when missing: undefined

// ---- ANSWER ----
// `a?.b` returns undefined instead of throwing when `a` is null or undefined,
// and `?? fallback` turns that undefined into something worth showing.
