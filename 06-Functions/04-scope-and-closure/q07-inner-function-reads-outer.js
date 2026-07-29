/* =============================================================
   06-Functions / 04-scope-and-closure / Q07
   ============================================================= */

// ---- QUESTION ----
// Can an inner function read and also modify a variable that belongs to its outer function?

// ---- BEKKHA (Bangla) ----
// Inner function baiirer function er variable read O update dutoi korte pare, karon se scope chain e oita pay.
// Copy hoy na - inner function original variable er upor i kaj kore, tai change baire o dekha jay.
// Eta i closure er base - inner function outer variable ke dhore rakhe.
// Common bug: inner function e same naam e let/const diye dile ar bairer ta update hoy na, notun shadow variable toiri hoy.
// Update korte hole naam re-declare korte parbe na, direct assign korte hobe.

// ---- CODE ----
function orderProcessor() {
  let orderStatus = "pending";
  let totalItems = 2;

  function markShipped() {
    orderStatus = "shipped";
    totalItems = totalItems + 1;
    console.log("inside markShipped, orderStatus ->", orderStatus);
  }

  function accidentalShadow() {
    let orderStatus = "cancelled";
    console.log("inside accidentalShadow, local orderStatus ->", orderStatus);
  }

  console.log("before inner call, orderStatus ->", orderStatus);
  markShipped();
  console.log("after inner call, orderStatus ->", orderStatus);
  console.log("after inner call, totalItems ->", totalItems);

  accidentalShadow();
  console.log("outer value untouched by shadow ->", orderStatus);
}

orderProcessor();

// ---- OUTPUT ----
// before inner call, orderStatus -> pending
// inside markShipped, orderStatus -> shipped
// after inner call, orderStatus -> shipped
// after inner call, totalItems -> 3
// inside accidentalShadow, local orderStatus -> cancelled
// outer value untouched by shadow -> shipped

// ---- UTTOR (short answer) ----
// Inner function outer variable read ar change dutoi korte pare, jodi na sei naam abar let/const diye declare kore.
