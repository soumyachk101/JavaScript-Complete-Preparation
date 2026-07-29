/* =============================================================
   06-Functions / 04-scope-and-closure / Q08
   ============================================================= */

// ---- QUESTION ----
// What is variable shadowing, and how does an inner declaration hide the outer variable of the same name?

// ---- BEKKHA (Bangla) ----
// Shadowing mane bhitorer scope e same naam e notun variable declare kora, ja bairer ta ke dhake dey.
// Bhitore oi naam likhle bhitorer ta i pao, bairer ta ochhut thake ar block ses hole abar fire ashe.
// Function parameter o shadow kore - parameter naam bairer variable er same hole bhitore parameter i jete.
// Common bug: bhabo je bhitore assign korle bairer value change hobe, kintu shadow howay bairer ta same i thake.
// Debug korar somoy eta khub confusing, tai alada meaningful naam use kora bhalo.

// ---- CODE ----
let discountRate = 10;

function applyMemberDiscount() {
  let discountRate = 25;
  console.log("inside function, shadowed discountRate ->", discountRate);
  discountRate = 30;
  console.log("inside function after change ->", discountRate);
}

applyMemberDiscount();
console.log("outside function, original discountRate ->", discountRate);

function showPrice(discountRate) {
  console.log("parameter shadows outer, discountRate ->", discountRate);
}

showPrice(99);
console.log("outer still ->", discountRate);

{
  let discountRate = 50;
  console.log("inside block, discountRate ->", discountRate);
}
console.log("after block, discountRate ->", discountRate);

// ---- OUTPUT ----
// inside function, shadowed discountRate -> 25
// inside function after change -> 30
// outside function, original discountRate -> 10
// parameter shadows outer, discountRate -> 99
// outer still -> 10
// inside block, discountRate -> 50
// after block, discountRate -> 10

// ---- UTTOR (short answer) ----
// Same naam e bhitore declare korle bairer variable dheke jay (shadow), ar bhitorer change baire pouchay na.
