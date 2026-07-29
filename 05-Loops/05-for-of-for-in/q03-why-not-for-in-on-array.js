/* =============================================================
   05-Loops / 05-for-of-for-in / Q03
   ============================================================= */

// ---- QUESTION ----
// Why should you NOT use `for...in` to loop over an array?

// ---- BEKKHA (Bangla) ----
// Tinte karon:
//   1) index STRING hisebe ashe, number noy — "0" + 1 = "01" hoye jabe
//   2) array-e kono extra property thakle seta-o loop-e ashbe
//   3) order guarantee nei (practically thik thake, kintu spec-e nei)
// Array-e for...of ba classic for use koro.

// ---- CODE ----
const priceList = [100, 200, 300];
priceList.discountCode = "SAVE10";      // array-eo property boshano jay

console.log("for...in diye:");
for (const key in priceList) {
  console.log("  key:", key, "| typeof key:", typeof key);
}

console.log("for...of diye:");
for (const price of priceList) {
  console.log("  price:", price, "| typeof price:", typeof price);
}

// ---- OUTPUT ----
// for...in diye:
//   key: 0 | typeof key: string
//   key: 1 | typeof key: string
//   key: 2 | typeof key: string
//   key: discountCode | typeof key: string
// for...of diye:
//   price: 100 | typeof price: number
//   price: 200 | typeof price: number
//   price: 300 | typeof price: number

// ---- UTTOR (short answer) ----
// for...in index-ke string dey ar extra property-o dey. Array-e for...of use koro.
