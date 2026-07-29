/* =============================================================
   06-Functions / 04-scope-and-closure / Q03
   ============================================================= */

// ---- QUESTION ----
// How do let and const behave with block scope inside blocks, if statements, and for loops?

// ---- BEKKHA (Bangla) ----
// let ar const block scoped, mane { } er bhitor declare korle shudhu oi block er bhitorei bache.
// if block, for loop, ba just ekta khali { } block - shob ktai alada scope toiri kore.
// Block ses hole variable ta ses, baire access korle ReferenceError.
// Common bug: for loop er let index loop er baire use korar chesta kora -> "index is not defined".
// Loop er por value lagle loop er baire alada ekta variable e rakhte hoy.

// ---- CODE ----
{
  let blockMessage = "I live only inside this block";
  const blockLimit = 10;
  console.log("inside block, blockMessage ->", blockMessage);
  console.log("inside block, blockLimit ->", blockLimit);
}

try {
  console.log(blockMessage);
} catch (error) {
  console.log("outside block ->", error.message);
}

if (true) {
  let loginStatus = "active";
  console.log("inside if, loginStatus ->", loginStatus);
}

try {
  console.log(loginStatus);
} catch (error) {
  console.log("outside if ->", error.message);
}

let lastSeenIndex = -1;
for (let itemIndex = 0; itemIndex < 3; itemIndex++) {
  console.log("inside for, itemIndex ->", itemIndex);
  lastSeenIndex = itemIndex;
}

try {
  console.log(itemIndex);
} catch (error) {
  console.log("after for ->", error.message);
}
console.log("value kept outside loop, lastSeenIndex ->", lastSeenIndex);

// ---- OUTPUT ----
// inside block, blockMessage -> I live only inside this block
// inside block, blockLimit -> 10
// outside block -> blockMessage is not defined
// inside if, loginStatus -> active
// outside if -> loginStatus is not defined
// inside for, itemIndex -> 0
// inside for, itemIndex -> 1
// inside for, itemIndex -> 2
// after for -> itemIndex is not defined
// value kept outside loop, lastSeenIndex -> 2

// ---- UTTOR (short answer) ----
// let/const shudhu tader { } block er bhitor bache, baire gele ReferenceError.
// Loop er por value lagle baire declare kora variable e save koro.
