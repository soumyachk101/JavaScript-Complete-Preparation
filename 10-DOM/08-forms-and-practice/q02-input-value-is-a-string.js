/* =============================================================
   10-DOM / 08-forms-and-practice / Q02
   ============================================================= */

// ---- QUESTION ----
// Why does `ageInput.value + 1` give "301" instead of 31?

// ---- EXPLANATION ----
// `.value` is ALWAYS a string, even on `<input type="number">`.
// So `+` concatenates instead of adding — the classic beginner trap.
// Convert first with `Number(...)`, or use `.valueAsNumber` which number
// inputs provide for free (it gives NaN when the box is empty).
// Always check the result with `Number.isNaN` before you trust it.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const ageInputElement = document.getElementById("ageInput");

  console.log("typeof value:", typeof ageInputElement.value);
  console.log("the trap:", ageInputElement.value + 1);

  const ageAsNumber = Number(ageInputElement.value);
  console.log("after Number():", ageAsNumber + 1);
  console.log("valueAsNumber:", ageInputElement.valueAsNumber);

  ageInputElement.value = "not a number";
  console.log("bad input becomes:", Number(ageInputElement.value));
  console.log("is it NaN?", Number.isNaN(Number(ageInputElement.value)));
}

// ---- OUTPUT ----
// Browser: the age box ends up holding text the number input refuses to keep,
//          so it may look empty.
// Console: typeof value: string
//          the trap: 301
//          after Number(): 31
//          valueAsNumber: 30
//          bad input becomes: NaN
//          is it NaN? true

// ---- ANSWER ----
// `.value` is always a string; convert with `Number()` and test with `Number.isNaN`.
