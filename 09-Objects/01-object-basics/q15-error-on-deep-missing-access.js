/* =============================================================
   09-Objects / 01-object-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does reading two levels deep on a missing property throw a TypeError?

// ---- EXPLANATION ----
// If obj.a is undefined, then obj.a.b means undefined.b — and undefined has no properties.
// So JS throws a TypeError: "Cannot read properties of undefined".
// One level is safe, two levels is risky — this is one of the most common runtime crashes.
// Solution: optional chaining (?.) or checking beforehand.

// ---- CODE ----
const apiResponse = {
  status: "ok",
};

console.log("one level =", apiResponse.data);

try {
  console.log(apiResponse.data.userName);
} catch (accessError) {
  console.log("caught error =", accessError.constructor.name);
  console.log("message =", accessError.message);
}

// ---- OUTPUT ----
// one level = undefined
// caught error = TypeError
// message = Cannot read properties of undefined (reading 'userName')

// ---- ANSWER ----
// Using dot access on undefined throws a TypeError, so deep access needs a guard.
