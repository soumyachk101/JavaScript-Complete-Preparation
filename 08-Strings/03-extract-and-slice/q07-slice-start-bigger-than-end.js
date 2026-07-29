/* =============================================================
   08-Strings / 03-extract-and-slice / Q07
   ============================================================= */

// ---- QUESTION ----
// What does slice return when the start index is greater than the end index?

// ---- BEKKHA (Bangla) ----
// slice kokhono argument gulo swap kore na. start > end hole se shudhu
// ekta FAKA string dey - kono error nei, kono warning nei.
// Ei silent empty string beginner-der jonno boro trap, karon bug ta
// onno kothao dhora pore. substring kintu ulta - se swap kore ney.

// ---- CODE ----
const productName = "Laptop";
const wrongOrderResult = productName.slice(4, 1);

console.log("slice(4, 1) result ->", JSON.stringify(wrongOrderResult));
console.log("result length ->", wrongOrderResult.length);
console.log("empty string falsy ->", Boolean(wrongOrderResult));

// ---- OUTPUT ----
// slice(4, 1) result -> ""
// result length -> 0
// empty string falsy -> false

// ---- UTTOR (short answer) ----
// slice-e start > end hole faka string pao, error noy.
