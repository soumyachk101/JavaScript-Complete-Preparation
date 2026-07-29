/* =============================================================
   05-Loops / 07-array-loop-methods / Q01
   ============================================================= */

// ---- QUESTION ----
// What does forEach do, and what does it return?

// ---- BEKKHA (Bangla) ----
// forEach protita element-er upor ekbar kore callback chalay. Callback
// tinTe jinis pay: value, index, ar puro array. Sob theke boro kotha —
// forEach kichu RETURN kore na, always undefined dey. Tai
// "const result = list.forEach(...)" likhle result undefined hobe.
// forEach shudhu SIDE EFFECT (print, DB save) er jonno.

// ---- CODE ----
const fruitList = ["apple", "banana", "cherry"];

fruitList.forEach(function (currentFruit, currentIndex) {
  console.log("Index", currentIndex, "->", currentFruit);
});

const returnedValue = fruitList.forEach((currentFruit) => currentFruit);
console.log("forEach ki return korlo?", returnedValue);

// ---- OUTPUT ----
// Index 0 -> apple
// Index 1 -> banana
// Index 2 -> cherry
// forEach ki return korlo? undefined

// ---- UTTOR (short answer) ----
// forEach = protita element-e kaj koro, kintu return undefined.
// Notun array chaile map use koro.
