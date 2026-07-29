/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q01
   ============================================================= */

// ---- QUESTION ----
// What does [10, 9, 100, 25, 3].sort() return when you call sort() with no
// comparator function, and why is the result not what most people expect?

// ---- BEKKHA (Bangla) ----
// sort() by default number-ke number hisebe compare kore na.
// Prottek element-ke age String()-e convert kore, tarpor UTF-16 code unit
// onujayi compare kore - mane dictionary order, size order noy.
// Tai 100 chole ase 9-er age, karon "100" string-ta "9" string-er age pore.
// Trap: chhoto array-te bhul-ta chokhe pore na, boro data-te bug hoye jay.
// Number sort korte hole always nijer comparator dite hobe.

// ---- CODE ----
const mixedNumbers = [10, 9, 100, 25, 3];

console.log("Step 1 - original mixedNumbers ->", mixedNumbers);

const defaultSortedNumbers = [...mixedNumbers].sort();
console.log("Step 2 - sort() with no comparator ->", defaultSortedNumbers);

const asStrings = mixedNumbers.map(function (currentNumber) {
  return String(currentNumber);
});
console.log("Step 3 - what sort() actually compares ->", asStrings);

const correctlySortedNumbers = [...mixedNumbers].sort(function (firstNumber, secondNumber) {
  return firstNumber - secondNumber;
});
console.log("Step 4 - sort() with a numeric comparator ->", correctlySortedNumbers);

// ---- OUTPUT ----
// (auto)

// ---- UTTOR (short answer) ----
// Default sort() element-ke string banie compare kore, tai 100 chole ase 9-er age.
// Number-er jonno comparator (firstNumber - secondNumber) dite-i hobe.
