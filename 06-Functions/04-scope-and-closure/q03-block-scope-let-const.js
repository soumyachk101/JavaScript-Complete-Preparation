/* =============================================================
   06-Functions / 04-scope-and-closure / Q03
   ============================================================= */

// ---- QUESTION ----
// How do let and const behave with block scope inside blocks, if statements, and for loops?

// ---- EXPLANATION ----
// let and const are block scoped, meaning declaring inside { } only keeps them alive inside that block.
// An if block, a for loop, or even a plain empty { } block - each creates a separate scope.
// Once the block ends, the variable is gone, accessing it outside gives a ReferenceError.
// Common bug: trying to use a for loop's let index outside the loop -> "index is not defined".
// If the value is needed after the loop, store it in a separate variable declared outside.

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

// ---- ANSWER ----
// let/const only live inside their { } block, going outside gives a ReferenceError.
// If a value is needed after a loop, save it in a variable declared outside.
